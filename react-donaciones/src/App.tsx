import { useState, useEffect } from 'react'
import { Toaster } from 'sonner'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CausesSection from './components/CausesSection'
import ImpactSection from './components/ImpactSection'
import HowItWorksSection from './components/HowItWorksSection'
import ShabbatSection from './components/ShabbatSection'
import DonationWidget from './components/DonationWidget'
import TransparencySection from './components/TransparencySection'
import StoriesSection from './components/StoriesSection'
import FAQSection from './components/FAQSection'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import VideoBackground from './components/VideoBackground'

function App() {
  const [isHighContrast, setIsHighContrast] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('highContrast') === 'true'
    }
    return false
  })

  useEffect(() => {
    if (isHighContrast) {
      document.documentElement.classList.add('high-contrast')
    } else {
      document.documentElement.classList.remove('high-contrast')
    }
  }, [isHighContrast])

  return (
    <div className={`
      min-h-screen relative overflow-x-hidden transition-all duration-500
      ${isHighContrast 
        ? 'bg-gradient-to-b from-white via-gray-50 to-white text-gray-900' 
        : 'bg-dark-gradient text-white'
      }
    `}>
      {/* Video background - fluido y optimizado, visible en ambos modos */}
      <VideoBackground />
      
      {/* Background noise effect */}
      <div className="fixed inset-0 noise-bg pointer-events-none z-[2]" />
      
      {/* Animated gradient overlay - solo en modo oscuro */}
      {!isHighContrast && (
        <div className="fixed inset-0 opacity-20 z-[2]">
          <div className="absolute top-0 left-0 w-full h-full bg-neon-gradient blur-3xl animate-pulse" />
        </div>
      )}

      <div className="relative z-10">
        <Navbar />
        <main className="pb-80">
          <Hero />
          <CausesSection />
          <ImpactSection />
          <HowItWorksSection />
          <ShabbatSection />
          <DonationWidget />
          <TransparencySection />
          <StoriesSection />
          <FAQSection />
        </main>
        <Footer />
        <ThemeToggle onThemeChange={setIsHighContrast} />
      </div>

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        theme="dark"
        toastOptions={{
          style: {
            background: 'rgba(26, 26, 46, 0.95)',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            color: '#ffffff',
          },
        }}
      />
    </div>
  )
}

export default App
