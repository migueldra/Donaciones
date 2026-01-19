import { useRef, useEffect, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    // Check if element is already visible on mount
    const checkVisibility = () => {
      if (!ref.current) return false
      
      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight || document.documentElement.clientHeight
      const windowWidth = window.innerWidth || document.documentElement.clientWidth
      
      // Parse rootMargin (e.g., "50px" -> 50)
      const margin = parseInt(rootMargin.replace('px', '')) || 0
      
      const isInViewport = 
        rect.top < windowHeight + margin &&
        rect.bottom > -margin &&
        rect.left < windowWidth &&
        rect.right > 0

      return isInViewport
    }

    // Check immediately
    if (checkVisibility()) {
      setIsVisible(true)
      if (triggerOnce) {
        return // Don't set up observer if already visible and triggerOnce
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (triggerOnce && ref.current) {
            observer.unobserve(ref.current)
          }
        } else if (!triggerOnce) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    // Small delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      if (ref.current) {
        // Check again in case element moved
        if (!checkVisibility()) {
          observer.observe(ref.current)
        }
      }
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, rootMargin, triggerOnce])

  return { ref, isVisible }
}
