import { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { cn } from '@/lib/utils'
import ScrollReveal from './ScrollReveal'

interface FAQItem {
  question: string
  answer: string
}

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs: FAQItem[] = [
    {
      question: '¿Cómo puedo estar seguro de que mi donación llegará a su destino?',
      answer: 'Garantizamos transparencia total. Publicamos reportes trimestrales detallados y auditorías externas anuales. Puedes ver exactamente cómo se utilizan los fondos en nuestra sección de Transparencia.',
    },
    {
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos tarjetas de crédito y débito, PSE (Pagos Seguros en Línea) y PayPal. Todos los pagos se procesan de forma segura mediante plataformas certificadas.',
    },
    {
      question: '¿Puedo hacer donaciones mensuales?',
      answer: 'Sí, ofrecemos la opción de donaciones únicas o mensuales. Las donaciones mensuales nos permiten planificar mejor y tener un impacto más sostenible.',
    },
    {
      question: '¿Recibiré un comprobante de mi donación?',
      answer: 'Sí, si lo solicitas, te enviaremos un certificado de donación por email que puedes usar para declaraciones de impuestos (según la legislación de tu país).',
    },
    {
      question: '¿Puedo hacer donaciones anónimas?',
      answer: 'Absolutamente. Respetamos tu privacidad y ofrecemos la opción de hacer donaciones anónimas si así lo prefieres.',
    },
    {
      question: '¿Cómo puedo cancelar una donación mensual?',
      answer: 'Puedes cancelar tu donación mensual en cualquier momento desde tu perfil de donante o contactándonos directamente. No hay penalizaciones ni complicaciones.',
    },
    {
      question: '¿Qué porcentaje de mi donación va directamente a las causas?',
      answer: 'El 75% de cada donación va directamente a los programas y causas. El 15% se destina a operaciones, 7% a recaudación y 3% a reservas. Publicamos estos datos trimestralmente.',
    },
    {
      question: '¿Puedo elegir a qué causa específica va mi donación?',
      answer: 'Sí, puedes seleccionar la causa específica que deseas apoyar al hacer tu donación. También ofrecemos la opción de donar al fondo general para que distribuyamos según las necesidades más urgentes.',
    },
  ]

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto max-w-3xl">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4">
              <HelpCircle className="h-8 w-8 text-neon-cyan" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Preguntas</span>
              <span className="text-white"> frecuentes</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre nuestras donaciones
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 0.1}>
              <Card
                className={cn(
                  'glass transition-all duration-300 cursor-pointer',
                  openIndex === index && 'border-neon-cyan/50 shadow-neon-cyan'
                )}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-2 pr-8">
                      {faq.question}
                    </h3>
                    <div
                      className={cn(
                        'overflow-hidden transition-all duration-300',
                        openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      )}
                    >
                      <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 text-neon-cyan flex-shrink-0 transition-transform duration-300',
                      openIndex === index && 'transform rotate-180'
                    )}
                  />
                </div>
              </CardContent>
            </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection
