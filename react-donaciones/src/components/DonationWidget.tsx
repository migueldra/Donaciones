import { useState } from 'react'
import { z } from 'zod'
import { CreditCard, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ScrollReveal from './ScrollReveal'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Checkbox } from './ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { toast } from 'sonner'
import { paymentGateway, paymentGatewayType, ePaycoConfig } from '@/config/bankAccount'

const donationSchema = z.object({
  amount: z.number().min(1, 'El monto debe ser mayor a 0'),
  frequency: z.enum(['one-time', 'monthly']),
  paymentMethod: z.enum(['card', 'pse', 'paypal']),
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  document: z.string().min(5, 'Documento inválido'),
  message: z.string().optional(),
  wantsCertificate: z.boolean(),
  isAnonymous: z.boolean(),
})

type DonationFormData = z.infer<typeof donationSchema>

const DonationWidget = () => {
  const [formData, setFormData] = useState<Partial<DonationFormData>>({
    amount: 25,
    frequency: 'one-time',
    paymentMethod: 'card',
    wantsCertificate: false,
    isAnonymous: false,
  })
  const [customAmount, setCustomAmount] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const presetAmounts = [25, 50, 100, 250]

  const handleAmountChange = (amount: number) => {
    setFormData({ ...formData, amount })
    setCustomAmount('')
    setErrors({ ...errors, amount: '' })
  }

  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value)
    const numValue = parseFloat(value)
    if (!isNaN(numValue) && numValue > 0) {
      setFormData({ ...formData, amount: numValue })
      setErrors({ ...errors, amount: '' })
    }
  }

  const handleInputChange = (field: keyof DonationFormData, value: any) => {
    setFormData({ ...formData, [field]: value })
    setErrors({ ...errors, [field]: '' })
  }

  const validateForm = (): boolean => {
    try {
      donationSchema.parse(formData)
      setErrors({})
      return true
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {}
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message
          }
        })
        setErrors(newErrors)
      }
      return false
    }
  }

  const buildPaymentUrl = (): string => {
    // Para ePayco, no se construye URL, se usa formulario POST
    if (paymentGatewayType === 'epayco') {
      return 'epayco_form' // Marcador especial para ePayco
    }

    if (!paymentGateway.baseUrl) {
      toast.error('La pasarela de pagos no está configurada. Por favor, contacta al administrador.')
      return ''
    }

    const amount = formData.amount || 0
    const amountInCents = Math.round(amount * 100) // Convertir a centavos para la mayoría de pasarelas

    // Calcular URLs de retorno con el origen actual
    const baseUrl = window.location.origin
    const returnUrl = baseUrl + paymentGateway.returnUrl
    const cancelUrl = baseUrl + paymentGateway.cancelUrl

    // Construir parámetros según el método de pago
    const params = new URLSearchParams({
      amount: amountInCents.toString(),
      currency: paymentGateway.currency,
      description: `${paymentGateway.description} - $${amount.toLocaleString('es-CO')}`,
      reference: `DON-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, // Referencia única
      buyerName: formData.name || '',
      buyerEmail: formData.email || '',
      buyerDocument: formData.document || '',
      returnUrl: returnUrl,
      cancelUrl: cancelUrl,
    })

    // Agregar public key si está configurado
    if (paymentGateway.publicKey) {
      params.append('publicKey', paymentGateway.publicKey)
    }

    // Si el método es PSE, agregar parámetro específico
    if (formData.paymentMethod === 'pse') {
      params.append('paymentMethod', 'PSE')
      params.append('paymentMethodType', 'PSE')
    } else if (formData.paymentMethod === 'card') {
      params.append('paymentMethod', 'CARD')
      params.append('paymentMethodType', 'CARD')
    }

    // Construir URL completa
    // Si la URL base ya tiene parámetros, usar &, sino usar ?
    const separator = paymentGateway.baseUrl.includes('?') ? '&' : '?'
    const finalUrl = `${paymentGateway.baseUrl}${separator}${params.toString()}`
    
    return finalUrl
  }

  const handleEpaycoSmartCheckout = async () => {
    try {
      // URL del backend - ajustar según tu configuración
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'
      
      // Crear sesión en el backend
      const response = await fetch(`${API_URL}/api/payments/epayco/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: formData.amount || 0,
          currency: 'COP',
          name: 'Donación Comunidad Judía',
          description: `Donación de $${(formData.amount || 0).toLocaleString('es-CO')} COP`,
          customerEmail: formData.email,
          customerName: formData.name,
          customerDocument: formData.document,
          invoiceId: `DON-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.message || 'Error al crear sesión de pago')
      }

      const { data } = await response.json()
      const { sessionId } = data

      // Verificar que ePayco está disponible
      if (typeof window === 'undefined' || !window.ePayco) {
        throw new Error('ePayco Smart Checkout no está disponible. Por favor, recarga la página.')
      }

      // Configurar y abrir Smart Checkout
      const checkout = window.ePayco.checkout.configure({
        sessionId: sessionId,
        type: 'onpage', // 'onpage' | 'standard'
        test: ePaycoConfig.testMode || false,
      })

      // Event handlers
      checkout.onCreated(() => {
        console.log('✅ ePayco Smart Checkout creado')
        toast.success('Checkout abierto', {
          description: 'Completa el pago en el formulario',
        })
      })

      checkout.onErrors((errors: any) => {
        console.error('❌ Error en ePayco:', errors)
        toast.error('Error en el proceso de pago', {
          description: 'Por favor, intenta nuevamente',
        })
        setIsLoading(false)
      })

      checkout.onClosed(() => {
        console.log('🔒 ePayco Smart Checkout cerrado')
        setIsLoading(false)
        // Opcional: redirigir o actualizar estado
        // window.location.href = '/donacion-exitosa'
      })

      // Abrir checkout
      checkout.open()
    } catch (error) {
      console.error('Error al procesar pago con ePayco:', error)
      toast.error('Error al procesar el pago', {
        description: error instanceof Error ? error.message : 'Por favor, intenta nuevamente',
        duration: 5000,
      })
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Por favor, completa todos los campos correctamente')
      return
    }

    setIsLoading(true)

    try {
      // Si es ePayco, usar Smart Checkout
      if (paymentGatewayType === 'epayco') {
        // Usar Smart Checkout de ePayco
        await handleEpaycoSmartCheckout()
        return
      }

      // Para otras pasarelas (Wompi, PayU), usar redirección GET
      const paymentUrl = buildPaymentUrl()
      
      if (!paymentUrl || paymentUrl === 'epayco_form') {
        setIsLoading(false)
        return
      }

      // Mostrar mensaje de redirección
      toast.info('Redirigiendo a la pasarela de pagos...', {
        description: 'Serás redirigido en un momento',
        duration: 2000,
      })

      // Redirigir después de un breve delay para que el usuario vea el mensaje
      setTimeout(() => {
        window.location.href = paymentUrl
      }, 500)
    } catch (error) {
      console.error('Error al procesar el pago:', error)
      toast.error('Error al procesar el pago', {
        description: 'Por favor, intenta nuevamente o contacta con soporte.',
        duration: 5000,
      })
      setIsLoading(false)
    }
  }

  return (
    <section id="donacion" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-2xl">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Haz tu</span>
              <span className="text-white"> donación</span>
            </h2>
            <p className="text-white/70 text-lg">
              "La Torá es el camino de la vida". Tu generosidad transforma vidas y fortalece nuestra comunidad judía.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <Card className="glass-strong border-neon-cyan/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-neon-cyan" />
              Formulario de donación
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Amount Selection */}
              <div>
                <Label className="text-base mb-3 block">Monto de donación</Label>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {presetAmounts.map((amount) => (
                    <Button
                      key={amount}
                      type="button"
                      variant={formData.amount === amount ? 'default' : 'outline'}
                      className={formData.amount === amount ? '' : 'hover:border-neon-cyan'}
                      onClick={() => handleAmountChange(amount)}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>
                <Input
                  type="number"
                  placeholder="Monto personalizado"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  min="1"
                  step="0.01"
                  className="mt-2"
                />
                {errors.amount && (
                  <p className="text-red-400 text-sm mt-1">{errors.amount}</p>
                )}
              </div>

              {/* Frequency */}
              <div>
                <Label className="text-base mb-3 block">Frecuencia</Label>
                <Select
                  value={formData.frequency}
                  onValueChange={(value) => handleInputChange('frequency', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="one-time">Donación única</SelectItem>
                    <SelectItem value="monthly">Donación mensual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Payment Method */}
              <div>
                <Label className="text-base mb-3 block">Método de pago</Label>
                <Select
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleInputChange('paymentMethod', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="card">Tarjeta de crédito/débito</SelectItem>
                    <SelectItem value="pse">PSE</SelectItem>
                    <SelectItem value="paypal">PayPal</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Personal Information */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Información personal</h3>

                <div>
                  <Label htmlFor="name">Nombre completo *</Label>
                  <Input
                    id="name"
                    value={formData.name || ''}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Juan Pérez"
                  />
                  {errors.name && (
                    <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="juan@ejemplo.com"
                  />
                  {errors.email && (
                    <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="document">Número de documento *</Label>
                  <Input
                    id="document"
                    value={formData.document || ''}
                    onChange={(e) => handleInputChange('document', e.target.value)}
                    placeholder="1234567890"
                  />
                  {errors.document && (
                    <p className="text-red-400 text-sm mt-1">{errors.document}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="message">Mensaje (opcional)</Label>
                  <Textarea
                    id="message"
                    value={formData.message || ''}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Déjanos un mensaje..."
                    rows={3}
                  />
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="certificate"
                    checked={formData.wantsCertificate}
                    onCheckedChange={(checked) =>
                      handleInputChange('wantsCertificate', checked)
                    }
                  />
                  <Label
                    htmlFor="certificate"
                    className="text-sm font-normal cursor-pointer"
                  >
                    Deseo recibir certificado de donación
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="anonymous"
                    checked={formData.isAnonymous}
                    onCheckedChange={(checked) =>
                      handleInputChange('isAnonymous', checked)
                    }
                  />
                  <Label
                    htmlFor="anonymous"
                    className="text-sm font-normal cursor-pointer"
                  >
                    Donación anónima
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="default"
                size="lg"
                className="w-full text-lg py-6"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  <>
                    Donar ${formData.amount?.toFixed(2)}
                    {formData.frequency === 'monthly' && ' / mes'}
                  </>
                )}
              </Button>

              <p className="text-white/50 text-xs text-center">
                Tu información está protegida según la Halajá. Procesamos pagos de forma segura y transparente.
                <br />
                <span className="text-neon-cyan mt-1 block">"Tzedaká en secreto es más grande que Moshé Rabenu" (Talmud)</span>
              </p>
            </form>
          </CardContent>
        </Card>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default DonationWidget
