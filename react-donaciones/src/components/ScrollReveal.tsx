import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { ReactNode, useEffect, useState } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'scale'
  className?: string
}

const ScrollReveal = ({ 
  children, 
  delay = 0, 
  direction = 'up',
  className = '' 
}: ScrollRevealProps) => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05, rootMargin: '100px', triggerOnce: true })
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    if (isVisible && !hasAnimated) {
      setHasAnimated(true)
    }
  }, [isVisible, hasAnimated])

  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: 60, opacity: 0 }
      case 'down':
        return { y: -60, opacity: 0 }
      case 'left':
        return { x: 60, opacity: 0 }
      case 'right':
        return { x: -60, opacity: 0 }
      case 'fade':
        return { opacity: 0 }
      case 'scale':
        return { scale: 0.8, opacity: 0 }
      default:
        return { y: 60, opacity: 0 }
    }
  }

  const getAnimatePosition = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { y: 0, opacity: 1 }
      case 'left':
      case 'right':
        return { x: 0, opacity: 1 }
      case 'fade':
        return { opacity: 1 }
      case 'scale':
        return { scale: 1, opacity: 1 }
      default:
        return { y: 0, opacity: 1 }
    }
  }

  // Fallback solo para elementos que están inicialmente visibles
  useEffect(() => {
    if (!hasAnimated) {
      const checkInitialVisibility = () => {
        if (ref.current) {
          const rect = ref.current.getBoundingClientRect()
          const isInViewport = rect.top < window.innerHeight + 100 && rect.bottom > -100
          if (isInViewport && !hasAnimated) {
            // Pequeño delay para permitir que la animación se dispare primero
            setTimeout(() => {
              if (!hasAnimated) {
                setHasAnimated(true)
              }
            }, 100)
          }
        }
      }
      
      // Verificar después de que el componente se monte
      const timer = setTimeout(checkInitialVisibility, 200)
      return () => clearTimeout(timer)
    }
  }, [hasAnimated, ref])

  const shouldAnimate = isVisible || hasAnimated

  // Cambiar a div estático solo después de que la animación termine completamente
  const [animationComplete, setAnimationComplete] = useState(false)
  
  useEffect(() => {
    if (hasAnimated && shouldAnimate) {
      const timer = setTimeout(() => {
        setAnimationComplete(true)
      }, (delay + 0.6) * 1000 + 50)
      
      return () => clearTimeout(timer)
    }
  }, [hasAnimated, shouldAnimate, delay])

  if (animationComplete) {
    return (
      <div ref={ref} className={className} style={{ opacity: 1, transform: 'none' }}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      initial={getInitialPosition()}
      animate={shouldAnimate ? getAnimatePosition() : getInitialPosition()}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{ willChange: hasAnimated ? 'auto' : 'transform, opacity' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal
