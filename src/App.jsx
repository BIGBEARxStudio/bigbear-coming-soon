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
  const { isWorldMode, isTransitioning, transitionPhase } = useModeStore()

  // Update body classes and cursor
  useEffect(() => {
    const body = document.body
    
    if (isWorldMode) {
      body.className = 'world-mode'
      body.style.cursor = 'crosshair'
      body.style.background = isTransitioning ? '#000000' : '#0a0a0a'
    } else {
      body.className = 'build-mode'
      body.style.cursor = 'default'
      body.style.background = isTransitioning ? '#ffffff' : '#fafafa'
    }
  }, [isWorldMode, isTransitioning])

  // Calculate blur intensity based on transition phase
  const getBlurIntensity = () => {
    switch (transitionPhase) {
      case 'blur': return 'blur(8px)'
      case 'morph': return 'blur(4px)'
      default: return 'blur(0px)'
    }
  }

  // Calculate scale during transition
  const getScale = () => {
    switch (transitionPhase) {
      case 'blur': return 0.98
      case 'morph': return 1.02
      default: return 1
    }
  }

  return (
    <div className={`
      relative min-h-screen transition-all ease-out
      ${isWorldMode 
        ? 'bg-world-bg text-world-text' 
        : 'bg-build-bg text-build-text'
      }
      ${transitionPhase === 'blur' ? 'duration-200' : 
        transitionPhase === 'morph' ? 'duration-400' : 'duration-1000'}
    `}>
      {/* Reality shift overlay - more dramatic */}
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: transitionPhase === 'blur' ? 0.9 : 
                     transitionPhase === 'morph' ? 0.6 : 0,
            background: isWorldMode 
              ? 'radial-gradient(circle, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 100%)'
              : 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)'
          }}
          transition={{ 
            duration: transitionPhase === 'blur' ? 0.2 : 
                     transitionPhase === 'morph' ? 0.4 : 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        />
      )}

      {/* Scan lines during transition */}
      {transitionPhase === 'morph' && (
        <motion.div
          className="fixed inset-0 z-30 pointer-events-none"
          style={{
            background: `repeating-linear-gradient(
              0deg,
              transparent,
              transparent 2px,
              ${isWorldMode ? 'rgba(57, 255, 20, 0.1)' : 'rgba(59, 130, 246, 0.1)'} 2px,
              ${isWorldMode ? 'rgba(57, 255, 20, 0.1)' : 'rgba(59, 130, 246, 0.1)'} 4px
            )`
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        />
      )}

      {/* World Mode: Grain overlay */}
      <div className={`world-grain ${isWorldMode ? 'active' : ''}`} />
      
      {/* Build Mode: Grid overlay */}
      <div className={`build-grid ${!isWorldMode ? 'active' : ''}`} />

      {/* Subtle background movement */}
      <motion.div 
        className={`
          fixed inset-0 pointer-events-none transition-opacity
          ${isWorldMode ? 'opacity-20' : 'opacity-5'}
          ${transitionPhase === 'blur' ? 'duration-200' : 
            transitionPhase === 'morph' ? 'duration-400' : 'duration-1000'}
        `}
        style={{ y: backgroundY }}
      >
        <div className={`
          absolute inset-0 transition-all
          ${isWorldMode 
            ? 'bg-gradient-to-br from-world-accent/5 via-transparent to-world-secondary/5'
            : 'bg-gradient-to-br from-build-accent/5 via-transparent to-build-muted/5'
          }
          ${transitionPhase === 'blur' ? 'duration-200' : 
            transitionPhase === 'morph' ? 'duration-400' : 'duration-1000'}
        `} />
      </motion.div>

      {/* Mode toggle */}
      <ModeToggle />

      {/* Main content with lens blur effect */}
      <motion.div 
        className="relative z-10"
        animate={{
          filter: getBlurIntensity(),
          scale: getScale()
        }}
        transition={{
          duration: transitionPhase === 'blur' ? 0.2 : 
                   transitionPhase === 'morph' ? 0.4 : 0.6,
          ease: [0.4, 0, 0.2, 1]
        }}
      >
        <Hero />
        <SignalSection />
        <BuildStatus />
        <JoinTheDen />
        <Footer />
      </motion.div>
    </div>
  )
}

export default App