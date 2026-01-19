import React, { useEffect, useRef } from 'react'
import { TrendingUp, Users, Heart, DollarSign } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

interface StatProps {
  value: number
  label: string
  icon: React.ReactNode
  suffix?: string
  prefix?: string
}

const Stat = ({ value, label, icon, suffix = '', prefix = '' }: StatProps) => {
  const [displayValue, setDisplayValue] = React.useState(0)
  const [hasAnimated, setHasAnimated] = React.useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (hasAnimated) return // Ya se animó, no hacer nada más

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          const duration = 2000
          const steps = 60
          const increment = value / steps
          let current = 0

          const timer = setInterval(() => {
            current += increment
            if (current >= value) {
              setDisplayValue(value)
              clearInterval(timer)
              // Desconectar el observer después de la animación
              observer.disconnect()
            } else {
              setDisplayValue(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [value, hasAnimated])

  return (
    <div ref={ref} className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 text-neon-cyan">
        {icon}
      </div>
      <div className="text-4xl sm:text-5xl md:text-6xl font-bold neon-text mb-2">
        {prefix}
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="text-white/70 text-lg">{label}</div>
    </div>
  )
}

const ImpactSection = () => {
  const stats = [
    {
      value: 2500000,
      label: 'Dólares recaudados',
      icon: <DollarSign className="h-8 w-8" />,
      prefix: '$',
    },
    {
      value: 15000,
      label: 'Donantes activos',
      icon: <Users className="h-8 w-8" />,
    },
    {
      value: 500,
      label: 'Familias ayudadas',
      icon: <Heart className="h-8 w-8" />,
    },
    {
      value: 98,
      label: 'Transparencia',
      icon: <TrendingUp className="h-8 w-8" />,
      suffix: '%',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-neon-gradient blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Impacto</span>
              <span className="text-white"> en números</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              "La Torá es el camino de la vida". Cada donación suma y fortalece nuestra comunidad judía.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={index} direction="up" delay={index * 0.15}>
              <Stat {...stat} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ImpactSection
