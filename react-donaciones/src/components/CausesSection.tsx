import { Target } from 'lucide-react'
import CauseCard from './CauseCard'
import ScrollReveal from './ScrollReveal'
import StaggerReveal from './StaggerReveal'

const CausesSection = () => {
  const causes = [
    {
      id: '1',
      name: 'Educación judía',
      image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800',
      goal: 50000,
      current: 32500,
      donors: 234,
      description: 'Apoya la educación judía tradicional. Becas para estudiantes de escuelas judías, preservando nuestra herencia y enseñanzas.',
    },
    {
      id: '2',
      name: 'Ayuda a familias necesitadas',
      image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800',
      goal: 75000,
      current: 45200,
      donors: 189,
      description: 'Ayudamos a familias judías necesitadas con alimentos kasher, ropa y necesidades básicas para vivir con dignidad.',
    },
    {
      id: '3',
      name: 'Apoyo a ancianos y viudas',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800',
      goal: 100000,
      current: 67800,
      donors: 312,
      description: 'Cuidado y apoyo a nuestros mayores y viudas de la comunidad, respetando el valor de honrar a los padres.',
    },
    {
      id: '4',
      name: 'Proyectos en Israel',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      goal: 150000,
      current: 89000,
      donors: 156,
      description: 'Ayuda a familias que retornan a Israel y apoyo a proyectos comunitarios, fortaleciendo nuestra conexión con la Tierra Prometida.',
    },
  ]

  return (
    <section id="causas" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="container mx-auto">
        {/* Section header */}
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-cyan/10 mb-4">
              <Target className="h-8 w-8 text-neon-cyan" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              <span className="neon-text">Causas</span>
              <span className="text-white"> destacadas</span>
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              "La Torá es el camino de la vida". Elige la causa que más te inspire a ayudar a nuestra comunidad.
            </p>
          </div>
        </ScrollReveal>

        {/* Causes grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {causes.map((cause, index) => (
            <ScrollReveal key={cause.id} direction="up" delay={index * 0.1}>
              <CauseCard {...cause} />
            </ScrollReveal>
          ))}
        </div>

        {/* View all button */}
        <ScrollReveal direction="fade" delay={0.4}>
          <div className="text-center mt-12">
            <button className="text-neon-cyan hover:text-neon-pink transition-colors font-semibold text-lg">
              Ver todas las causas →
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default CausesSection
