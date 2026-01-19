import { Flame, Calendar, Heart } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import ScrollReveal from './ScrollReveal'

const ShabbatSection = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-cyan rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4">
              <Flame className="h-8 w-8 text-neon-cyan" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Shabbat</span>
              <span className="text-white">: El día sagrado</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              "La Torá es el camino de la vida". El Shabbat es un día especial para nuestra comunidad
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal direction="left" delay={0.1}>
            <Card className="glass hover:scale-105 transition-all duration-300 hover:shadow-neon-cyan">
              <CardHeader className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 text-neon-cyan mx-auto">
                  <Calendar className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">Día de descanso</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-center">
                  El Shabbat comienza el viernes al atardecer y termina el sábado al anochecer. 
                  Es un tiempo sagrado para descansar, reflexionar y estar en familia.
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <Card className="glass hover:scale-105 transition-all duration-300 hover:shadow-neon-cyan">
              <CardHeader className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 text-neon-cyan mx-auto">
                  <Flame className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">Encendido de velas</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-center">
                  Las mujeres de la familia encienden las velas de Shabbat antes del atardecer del viernes, 
                  trayendo luz y bendición al hogar.
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.3}>
            <Card className="glass hover:scale-105 transition-all duration-300 hover:shadow-neon-cyan">
              <CardHeader className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4 text-neon-cyan mx-auto">
                  <Heart className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">Comunidad y familia</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-center">
                  El Shabbat es un tiempo para reunirse en la sinagoga, compartir comidas especiales 
                  y fortalecer los lazos familiares y comunitarios.
                </p>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="fade" delay={0.4}>
          <div className="mt-12 text-center">
            <Card className="glass-strong border-neon-cyan/30 max-w-3xl mx-auto">
              <CardContent className="p-8">
                <p className="text-white/90 text-lg leading-relaxed">
                  "La Torá es el camino de la vida". El Shabbat nos recuerda la importancia de 
                  la fe, la familia y la comunidad. Cada Shabbat es una oportunidad para renovar 
                  nuestro compromiso con nuestros valores y con el bienestar de nuestra comunidad.
                </p>
                <p className="text-neon-cyan mt-4 font-semibold">
                  Que tengas un Shabbat Shalom (Sábado de paz)
                </p>
              </CardContent>
            </Card>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default ShabbatSection
