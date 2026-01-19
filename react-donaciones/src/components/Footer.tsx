import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import { Input } from './ui/input'
import { Button } from './ui/button'
import ScrollReveal from './ScrollReveal'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    organizacion: [
      { label: 'Sobre nosotros', href: '#sobre' },
      { label: 'Nuestro equipo', href: '#equipo' },
      { label: 'Carreras', href: '#carreras' },
      { label: 'Prensa', href: '#prensa' },
    ],
    recursos: [
      { label: 'Blog', href: '#blog' },
      { label: 'Guías', href: '#guias' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Centro de ayuda', href: '#ayuda' },
    ],
    legal: [
      { label: 'Términos y condiciones', href: '#terminos' },
      { label: 'Política de privacidad', href: '#privacidad' },
      { label: 'Política de cookies', href: '#cookies' },
      { label: 'Aviso legal', href: '#legal' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ]

  return (
    <footer id="contacto" className="relative border-t border-white/10 bg-dark-surface/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <ScrollReveal direction="fade" delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8 flex items-center justify-center">
                {/* Estrella de David */}
                <svg className="w-full h-full text-neon-cyan" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 5 L61 35 L95 35 L68 57 L79 95 L50 75 L21 95 L32 57 L5 35 L39 35 Z" />
                </svg>
              </div>
              <span className="text-xl font-bold neon-text">Donaciones</span>
            </div>
            <p className="text-white/70 mb-6 max-w-md">
              "La Torá es el camino de la vida". Fortaleciendo nuestra comunidad judía a través de 
              donaciones transparentes y responsables. Cada donación cuenta.
            </p>

            {/* Newsletter */}
            <div className="space-y-2">
              <p className="text-white font-semibold mb-2">Newsletter</p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1"
                />
                <Button variant="neon">Suscribirse</Button>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Organización</h3>
            <ul className="space-y-2">
              {footerLinks.organizacion.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Recursos</h3>
            <ul className="space-y-2">
              {footerLinks.recursos.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-neon-cyan transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </ScrollReveal>

        {/* Contact & Social */}
        <ScrollReveal direction="fade" delay={0.3}>
          <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-6 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-neon-cyan" />
                <span>donaciones@comunidadjudia.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-neon-cyan" />
                <span>+57 1 234 5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-neon-cyan" />
                <span>Bogotá, Colombia</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/70 hover:text-neon-cyan hover:border-neon-cyan/50 border border-white/10 transition-all"
                    aria-label={social.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Copyright */}
        <ScrollReveal direction="fade" delay={0.4}>
          <div className="border-t border-white/10 pt-8 mt-8 text-center text-white/50 text-sm">
            <p>© {currentYear} Donaciones - Comunidad Judía de Bogotá. Todos los derechos reservados.</p>
            <p className="mt-2 text-neon-cyan">"La Torá es el camino de la vida"</p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  )
}

export default Footer
