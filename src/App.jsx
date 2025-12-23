import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { useModeStore } from './store/modeStore'

// Components
import Hero from './components/Hero'
import SignalSection from './components/SignalSection'
import BuildStatus from './components/BuildStatus'
import JoinTheDen from './components/JoinTheDen'
import Footer from './components/Footer'
import ModeToggle from './components/ModeToggle'

function App() {
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const { isWorldMode, isTransitioning } = useModeStore()

  // Update body classes and cursor
  useEffect(() => {
    const body = document.body
    
    if (isWorldMode) {
      body.className = 'world-mode'
      body.style.cursor = 'crosshair'
      body.style.background = '#0a0a0a'
    } else {
      body.className = 'build-mode'
      body.style.cursor = 'default'
      body.style.background = '#fafafa'
    }
  }, [isWorldMode])

  return (
    <div className={`
      relative min-h-screen transition-all duration-800 ease-out
      ${isWorldMode 
        ? 'bg-world-bg text-world-text' 
        : 'bg-build-bg text-build-text'
      }
    `}>
      {/* Mode transition overlay */}
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-40 bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        />
      )}

      {/* World Mode: Grain overlay */}
      <motion.div 
        className="world-grain"
        animate={{ opacity: isWorldMode ? 0.03 : 0 }}
        transition={{ duration: 0.8 }}
      />
      
      {/* Build Mode: Grid overlay */}
      <motion.div 
        className="build-grid"
        animate={{ opacity: isWorldMode ? 0 : 1 }}
        transition={{ duration: 0.8 }}
      />

      {/* Subtle background movement */}
      <motion.div 
        className={`
          fixed inset-0 pointer-events-none transition-opacity duration-800
          ${isWorldMode ? 'opacity-20' : 'opacity-5'}
        `}
        style={{ y: backgroundY }}
      >
        <div className={`
          absolute inset-0 transition-all duration-800
          ${isWorldMode 
            ? 'bg-gradient-to-br from-world-accent/5 via-transparent to-world-secondary/5'
            : 'bg-gradient-to-br from-build-accent/5 via-transparent to-build-muted/5'
          }
        `} />
      </motion.div>

      {/* Mode toggle */}
      <ModeToggle />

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