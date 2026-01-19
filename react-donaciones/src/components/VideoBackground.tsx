import { useEffect, useRef, useState } from 'react'
import videoSrc from '@/assets/this.mp4?url'

const VideoBackground = () => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isHighContrast, setIsHighContrast] = useState(false)

  // Detectar cambios en el modo alto contraste
  useEffect(() => {
    const checkHighContrast = () => {
      setIsHighContrast(document.documentElement.classList.contains('high-contrast'))
    }

    // Verificar inicialmente
    checkHighContrast()

    // Observar cambios en la clase
    const observer = new MutationObserver(checkHighContrast)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Configurar video para reproducción fluida
    video.playbackRate = 1.0
    video.muted = true
    video.loop = true
    video.playsInline = true

    // Optimizar para rendimiento - usar hardware acceleration
    video.style.transform = 'translateZ(0)'
    video.style.willChange = 'auto'

    // Intentar reproducir
    const playPromise = video.play()
    
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          // Video iniciado correctamente
          video.playbackRate = 1.0 // Asegurar velocidad normal
        })
        .catch((error) => {
          console.log('Error al reproducir video:', error)
        })
    }

    // Manejar errores de carga
    video.addEventListener('error', (e) => {
      console.error('Error en video:', e)
    })

    // Asegurar que el video se mantenga reproduciendo
    const handleVisibilityChange = () => {
      if (document.hidden) {
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="fixed inset-0 w-full h-full object-cover pointer-events-none z-[1]"
      style={{
        opacity: isHighContrast ? 0.5 : 0.45, // Más visible en ambos modos
        mixBlendMode: isHighContrast ? 'multiply' : 'screen', // multiply para fondo blanco, screen para oscuro
        transform: 'translateZ(0)',
        willChange: 'auto',
        filter: isHighContrast 
          ? 'brightness(1.2) contrast(1.3) saturate(1.1)' // Más brillante en modo blanco
          : 'brightness(0.8) contrast(1.1)', // Normal en modo oscuro
      }}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
    >
      <source src={videoSrc} type="video/mp4" />
    </video>
  )
}

export default VideoBackground
