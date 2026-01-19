import { useEffect, useRef } from 'react'

interface Candle {
  id: number
  x: number
  y: number
  delay: number
}

const CandlesBackground = () => {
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

    const candles: Candle[] = []
    const candleCount = 8

    // Create candles at different positions
    for (let i = 0; i < candleCount; i++) {
      candles.push({
        id: i,
        x: (window.innerWidth / candleCount) * i + window.innerWidth / (candleCount * 2),
        y: window.innerHeight * (0.3 + Math.random() * 0.4),
        delay: Math.random() * 2,
      })
    }

    let animationFrame: number
    let isAnimating = true
    let lastTime = 0
    const targetFPS = 30
    const frameInterval = 1000 / targetFPS

    const drawCandle = (candle: Candle, time: number) => {
      const { x, y, delay } = candle
      const flicker = Math.sin((time + delay) * 2) * 2
      const flameHeight = 20 + flicker

      // Candle body - more visible
      ctx.fillStyle = 'rgba(240, 240, 240, 0.8)'
      ctx.fillRect(x - 8, y, 16, 60)

      // Flame - more visible
      const gradient = ctx.createLinearGradient(x, y - flameHeight, x, y)
      gradient.addColorStop(0, 'rgba(255, 200, 0, 0.9)')
      gradient.addColorStop(0.5, 'rgba(255, 150, 0, 0.7)')
      gradient.addColorStop(1, 'rgba(255, 100, 0, 0.5)')

      ctx.beginPath()
      ctx.ellipse(x, y - flameHeight / 2, 6 + flicker * 0.5, flameHeight, 0, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.fill()

      // Glow - more visible
      const glowGradient = ctx.createRadialGradient(x, y - flameHeight / 2, 0, x, y - flameHeight / 2, 60)
      glowGradient.addColorStop(0, 'rgba(255, 200, 0, 0.4)')
      glowGradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.2)')
      glowGradient.addColorStop(1, 'rgba(255, 200, 0, 0)')
      ctx.fillStyle = glowGradient
      ctx.fillRect(x - 60, y - flameHeight - 60, 120, 120)
    }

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
      
      candles.forEach((candle) => {
        drawCandle(candle, time / 1000)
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
      className="fixed inset-0 pointer-events-none z-[1] opacity-40"
      style={{ mixBlendMode: 'multiply' }}
    />
  )
}

export default CandlesBackground
