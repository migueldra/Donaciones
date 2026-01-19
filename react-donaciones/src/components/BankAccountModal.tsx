import { X, Copy, Check, Building2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { bankAccount, transferInstructions } from '@/config/bankAccount'
import { useState } from 'react'
import { toast } from 'sonner'

interface BankAccountModalProps {
  isOpen: boolean
  onClose: () => void
  donationAmount: number
}

const BankAccountModal = ({ isOpen, onClose, donationAmount }: BankAccountModalProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null)

  if (!isOpen) return null

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(fieldName)
      toast.success(`${fieldName} copiado al portapapeles`)
      setTimeout(() => setCopiedField(null), 2000)
    })
  }

  const copyAllInfo = () => {
    const allInfo = `
Banco: ${bankAccount.bank}
Tipo: ${bankAccount.accountType}
Número: ${bankAccount.accountNumber}
Titular: ${bankAccount.accountHolder}
${bankAccount.documentType}: ${bankAccount.documentNumber}
    `.trim()
    copyToClipboard(allInfo, 'Información completa')
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <Card className="glass-strong border-neon-cyan/50 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-neon-cyan" />
            <CardTitle>Información de cuenta bancaria</CardTitle>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-neon-cyan/10 border border-neon-cyan/30 rounded-lg p-4">
            <p className="text-center text-lg font-semibold text-neon-cyan mb-2">
              Monto a donar: ${donationAmount.toLocaleString('es-CO')}
            </p>
            <p className="text-center text-white/70 text-sm">
              Realiza la transferencia a la siguiente cuenta
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
              <div>
                <p className="text-white/60 text-sm">Banco</p>
                <p className="text-white font-semibold">{bankAccount.bank}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(bankAccount.bank, 'Banco')}
                className="h-8 w-8"
              >
                {copiedField === 'Banco' ? (
                  <Check className="h-4 w-4 text-neon-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
              <div>
                <p className="text-white/60 text-sm">Tipo de cuenta</p>
                <p className="text-white font-semibold">{bankAccount.accountType}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(bankAccount.accountType, 'Tipo de cuenta')}
                className="h-8 w-8"
              >
                {copiedField === 'Tipo de cuenta' ? (
                  <Check className="h-4 w-4 text-neon-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
              <div>
                <p className="text-white/60 text-sm">Número de cuenta</p>
                <p className="text-white font-semibold text-xl">{bankAccount.accountNumber || 'No configurado'}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(bankAccount.accountNumber, 'Número de cuenta')}
                className="h-8 w-8"
                disabled={!bankAccount.accountNumber}
              >
                {copiedField === 'Número de cuenta' ? (
                  <Check className="h-4 w-4 text-neon-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
              <div>
                <p className="text-white/60 text-sm">Titular</p>
                <p className="text-white font-semibold">{bankAccount.accountHolder || 'No configurado'}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => copyToClipboard(bankAccount.accountHolder, 'Titular')}
                className="h-8 w-8"
                disabled={!bankAccount.accountHolder}
              >
                {copiedField === 'Titular' ? (
                  <Check className="h-4 w-4 text-neon-green" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            {bankAccount.documentNumber && (
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10">
                <div>
                  <p className="text-white/60 text-sm">{bankAccount.documentType}</p>
                  <p className="text-white font-semibold">{bankAccount.documentNumber}</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(bankAccount.documentNumber, bankAccount.documentType)}
                  className="h-8 w-8"
                >
                  {copiedField === bankAccount.documentType ? (
                    <Check className="h-4 w-4 text-neon-green" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            )}
          </div>

          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-yellow-400 font-semibold mb-2">📧 Instrucciones importantes:</p>
            <ul className="text-white/80 text-sm space-y-1 list-disc list-inside">
              <li>Envía el comprobante de transferencia al email: <strong className="text-neon-cyan">{bankAccount.email || 'donaciones@comunidadjudia.org'}</strong></li>
              <li>Incluye tu nombre y el monto donado (${donationAmount.toLocaleString('es-CO')}) en el asunto</li>
              <li>Tu donación será procesada en 24-48 horas</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={copyAllInfo}
              className="flex-1"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copiar toda la información
            </Button>
            <Button
              variant="default"
              onClick={onClose}
              className="flex-1"
            >
              Entendido
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default BankAccountModal
