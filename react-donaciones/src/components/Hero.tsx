import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from './ui/button'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-3xl animate-pulse-neon" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse-neon" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Estrella de David icon */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center mb-6"
          >
            <div className="relative w-16 h-16">
              <svg className="w-full h-full text-neon-cyan animate-pulse" viewBox="0 0 100 100" fill="currentColor">
                <path d="M50 5 L61 35 L95 35 L68 57 L79 95 L50 75 L21 95 L32 57 L5 35 L39 35 Z" />
              </svg>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="neon-text">Donaciones</span>
            <span className="text-white"> para nuestra </span>
            <span className="neon-text-pink">comunidad judía</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="text-lg sm:text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            "La Torá es el camino de la vida". Únete a nuestra comunidad ayudando a quienes más lo necesitan. 
            Cada donación es un acto de bondad que fortalece nuestra comunidad.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              size="lg"
              variant="default"
              className="text-lg px-8 py-6 group"
              onClick={() => {
                document.getElementById('donacion')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Donar ahora
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6"
              onClick={() => {
                document.getElementById('causas')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Ver causas
            </Button>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
          >
            <div>
              <div className="text-3xl font-bold neon-text mb-2">10K+</div>
              <div className="text-white/60 text-sm">Donantes activos</div>
            </div>
            <div>
              <div className="text-3xl font-bold neon-text-pink mb-2">$2M+</div>
              <div className="text-white/60 text-sm">Recaudado</div>
            </div>
            <div>
              <div className="text-3xl font-bold neon-text-purple mb-2">500+</div>
              <div className="text-white/60 text-sm">Causas apoyadas</div>
            </div>
            <div>
              <div className="text-3xl font-bold neon-text mb-2">98%</div>
              <div className="text-white/60 text-sm">Transparencia</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-neon-cyan/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-neon-cyan rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export default Hero
