import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { Card, CardContent } from './ui/card'
import { Button } from './ui/button'
import ScrollReveal from './ScrollReveal'

const StoriesSection = () => {
  const stories = [
    {
      id: 1,
      name: 'Rivka Cohen',
      role: 'Miembro de la comunidad desde 2022',
      image: 'https://i.pravatar.cc/150?img=47',
      quote: 'Donar cada mes me conecta con mi fe y mi comunidad. Saber que estoy ayudando a la educación judía me llena de alegría. "La Torá es el camino de la vida" y siento que estoy contribuyendo a eso.',
      cause: 'Educación judía',
    },
    {
      id: 2,
      name: 'David Levy',
      role: 'Donante mensual',
      image: 'https://i.pravatar.cc/150?img=12',
      quote: 'La transparencia de esta plataforma es excepcional. Sé que mi donación va directamente a ayudar a familias judías necesitadas. Es una forma concreta de fortalecer nuestra comunidad.',
      cause: 'Ayuda a familias necesitadas',
    },
    {
      id: 3,
      name: 'Sarah Goldstein',
      role: 'Miembro desde 2021',
      image: 'https://i.pravatar.cc/150?img=33',
      quote: 'Apoyar a nuestros ancianos es honrar a nuestros padres. Cada donación me hace sentir que estoy cumpliendo con nuestros valores y fortaleciendo los lazos de nuestra comunidad.',
      cause: 'Apoyo a ancianos y viudas',
    },
    {
      id: 4,
      name: 'Rabí Moshe Ben-David',
      role: 'Rabino de la comunidad',
      image: 'https://i.pravatar.cc/150?img=20',
      quote: 'Como Rabino, recomiendo esta plataforma a mi congregación. La transparencia y el compromiso con nuestra comunidad son evidentes. Cada donación ayuda a fortalecer el pueblo judío.',
      cause: 'Proyectos en Israel',
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length)
  }

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-neon-purple rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Testimonios</span>
              <span className="text-white"> de nuestra comunidad</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              Conoce las experiencias de nuestros donantes y cómo están fortaleciendo nuestra comunidad judía
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <ScrollReveal direction="scale" delay={0.3}>
          <div className="relative">
          <Card className="glass-strong overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Image */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-neon-cyan/50 shadow-neon-cyan">
                    <img
                      src={stories[currentIndex].image}
                      alt={stories[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="h-8 w-8 text-neon-cyan mb-4 mx-auto md:mx-0" />
                  <p className="text-white/90 text-lg md:text-xl mb-6 italic">
                    "{stories[currentIndex].quote}"
                  </p>
                  <div>
                    <p className="text-white font-semibold text-lg">{stories[currentIndex].name}</p>
                    <p className="text-white/60 text-sm">{stories[currentIndex].role}</p>
                    <p className="text-neon-cyan text-sm mt-2">Causa: {stories[currentIndex].cause}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevStory}
              aria-label="Historia anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dots indicator */}
            <div className="flex gap-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-neon-cyan w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Ir a historia ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextStory}
              aria-label="Siguiente historia"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default StoriesSection
