import { CreditCard, CheckCircle, Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ScrollReveal from './ScrollReveal'

const HowItWorksSection = () => {
  const steps = [
    {
      number: 1,
      icon: <CreditCard className="h-8 w-8" />,
      title: 'Elige tu causa',
      description: 'Selecciona entre nuestras causas: educación judía, ayuda a familias necesitadas, apoyo a ancianos, o proyectos en Israel.',
    },
    {
      number: 2,
      icon: <CheckCircle className="h-8 w-8" />,
      title: 'Haz tu donación',
      description: 'Selecciona el monto y método de pago. El proceso es seguro y transparente. Cada donación ayuda a fortalecer nuestra comunidad.',
    },
    {
      number: 3,
      icon: <Heart className="h-8 w-8" />,
      title: 'Sigue el impacto',
      description: 'Recibe actualizaciones sobre cómo tu donación está transformando vidas y fortaleciendo nuestra comunidad judía.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Cómo</span>
              <span className="text-white"> funciona</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Tres pasos simples para hacer la diferencia en nuestra comunidad
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} direction="up" delay={index * 0.2}>
              <div className="relative">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-neon-gradient transform translate-x-4 z-0" />
                )}

                <Card className="relative z-10 hover:scale-105 transition-all duration-300 hover:shadow-neon-cyan">
                  <CardHeader className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 text-neon-cyan mx-auto">
                      {step.icon}
                    </div>
                    <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-neon-purple flex items-center justify-center text-white font-bold text-sm">
                      {step.number}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white/70 text-center">{step.description}</p>
                  </CardContent>
                </Card>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection
