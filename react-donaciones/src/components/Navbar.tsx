import { useState, useEffect } from 'react'
import { Heart, Menu, X } from 'lucide-react'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Causas', href: '#causas' },
    { label: 'Transparencia', href: '#transparencia' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'glass-strong shadow-neon-cyan'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2 text-xl font-bold neon-text hover:scale-105 transition-transform"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Estrella de David */}
              <svg className="w-full h-full text-neon-cyan" viewBox="0 0 100 100" fill="currentColor" stroke="currentColor" strokeWidth="2">
                <path d="M50 5 L61 35 L95 35 L68 57 L79 95 L50 75 L21 95 L32 57 L5 35 L39 35 Z" />
              </svg>
            </div>
            <span>Donaciones</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-neon-cyan transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="neon"
              size="default"
              onClick={() => {
                document.getElementById('donacion')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Donar
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white hover:text-neon-cyan transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-white/10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block text-white/80 hover:text-neon-cyan transition-colors font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              variant="neon"
              size="default"
              className="w-full"
              onClick={() => {
                setIsMobileMenuOpen(false)
                document.getElementById('donacion')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Donar
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
