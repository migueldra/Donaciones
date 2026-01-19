import { useState, useEffect } from 'react'
import { Contrast, Eye } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

interface ThemeToggleProps {
  onThemeChange?: (isHighContrast: boolean) => void
}

const ThemeToggle = ({ onThemeChange }: ThemeToggleProps) => {
  const [highContrast, setHighContrast] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('highContrast')
    if (saved === 'true') {
      setHighContrast(true)
      document.documentElement.classList.add('high-contrast')
      onThemeChange?.(true)
    }
  }, [onThemeChange])

  const toggleContrast = () => {
    const newValue = !highContrast
    setHighContrast(newValue)
    localStorage.setItem('highContrast', String(newValue))
    
    if (newValue) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
    
    onThemeChange?.(newValue)
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleContrast}
      className={cn(
        "fixed bottom-6 right-6 z-50 rounded-full w-12 h-12 transition-all",
        highContrast 
          ? "bg-white/20 border-2 border-gray-800 shadow-lg" 
          : "glass shadow-neon-cyan"
      )}
      aria-label="Toggle high contrast mode"
      title={highContrast ? "Modo oscuro" : "Modo alto contraste"}
    >
      {highContrast ? (
        <Eye className="h-5 w-5 text-gray-800" />
      ) : (
        <Contrast className="h-5 w-5 text-white/70" />
      )}
    </Button>
  )
}

export default ThemeToggle
