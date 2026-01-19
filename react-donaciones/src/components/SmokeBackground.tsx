import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  life: number
}

const SmokeBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const particles: Particle[] = []
    const particleCount = 12

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: canvas.height + Math.random() * 200,
        size: 150 + Math.random() * 250,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -0.2 - Math.random() * 0.4,
        opacity: 0.015 + Math.random() * 0.02,
        life: Math.random(),
      })
    }

    let animationFrame: number
    let isAnimating = true
    let lastTime = 0
    const targetFPS = 24
    const frameInterval = 1000 / targetFPS

    const animate = (time: number) => {
      if (!isAnimating) return

      // Throttle animation to target FPS
      const elapsed = time - lastTime
      if (elapsed < frameInterval) {
        animationFrame = requestAnimationFrame(animate)
        return
      }

      lastTime = time - (elapsed % frameInterval)

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, index) => {
        // Update particle
        particle.x += particle.speedX
        particle.y += particle.speedY
        particle.life += 0.002
        particle.opacity *= 0.998

        // Reset particle if it goes off screen or fades out
        if (
          particle.y < -particle.size ||
          particle.x < -particle.size ||
          particle.x > canvas.width + particle.size ||
          particle.opacity < 0.005
        ) {
          particle.x = Math.random() * canvas.width
          particle.y = canvas.height + Math.random() * 200
          particle.size = 150 + Math.random() * 250
          particle.speedX = (Math.random() - 0.5) * 0.3
          particle.speedY = -0.2 - Math.random() * 0.4
          particle.opacity = 0.015 + Math.random() * 0.02
          particle.life = 0
        }

        // Draw particle - subtle smoke effect
        const gradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          particle.size
        )
        gradient.addColorStop(0, `rgba(200, 200, 220, ${particle.opacity})`)
        gradient.addColorStop(0.3, `rgba(150, 150, 180, ${particle.opacity * 0.6})`)
        gradient.addColorStop(0.6, `rgba(100, 100, 140, ${particle.opacity * 0.3})`)
        gradient.addColorStop(1, `rgba(50, 50, 100, 0)`)

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      })

      animationFrame = requestAnimationFrame(animate)
    }

    animate(0)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrame)
      isAnimating = false
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] opacity-50"
      style={{ mixBlendMode: 'screen' }}
    />
  )
}

export default SmokeBackground
