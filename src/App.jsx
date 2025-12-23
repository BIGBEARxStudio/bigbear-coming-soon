import { motion, useScroll, useTransform } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useTheme } from './context/ThemeContext'

// Components
import Hero from './components/Hero'
import SignalSection from './components/SignalSection'
import BuildStatus from './components/BuildStatus'
import JoinTheDen from './components/JoinTheDen'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const { isDark, isTransitioning } = useTheme()

  // Update body class for theme
  useEffect(() => {
    if (isDark) {
      document.body.classList.remove('light-theme')
      document.body.style.cursor = 'crosshair'
    } else {
      document.body.classList.add('light-theme')
      document.body.style.cursor = 'default'
    }
  }, [isDark])

  return (
    <div className={`relative min-h-screen transition-all duration-800 ${
      isDark ? 'bg-asphalt text-white' : 'bg-ide-bg text-ide-text'
    }`}>
      {/* Theme transition overlay */}
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-40 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Animated grain overlay - only in dark mode */}
      {isDark && <div className="grain-overlay" />}
      
      {/* Subtle background gradient movement */}
      <motion.div 
        className={`fixed inset-0 opacity-20 pointer-events-none transition-opacity duration-800 ${
          isDark ? 'opacity-20' : 'opacity-5'
        }`}
        style={{ y: backgroundY }}
      >
        <div className={`absolute inset-0 ${
          isDark 
            ? 'bg-gradient-to-br from-street-green/5 via-transparent to-street-orange/5'
            : 'bg-gradient-to-br from-ide-accent/5 via-transparent to-gray-500/5'
        }`} />
      </motion.div>

      {/* Theme toggle button */}
      <ThemeToggle />

      {/* Main content */}
      <div className="relative z-10">
        <Hero />
        <SignalSection />
        <BuildStatus />
        <JoinTheDen />
        <Footer />
      </div>
    </div>
  )
}

export default App