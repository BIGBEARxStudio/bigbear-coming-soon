import { motion } from 'framer-motion'
import { useModeStore } from '../store/modeStore'

// Reality shift icons - more abstract
const WorldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 1v6m0 6v6"/>
    <path d="m1 12 6 0m6 0 6 0"/>
    <path d="m2 2 4 4m8 8 4 4"/>
    <path d="m2 22 4-4m8-8 4-4"/>
  </svg>
)

const BuildIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="0"/>
    <path d="M9 3v18"/>
    <path d="M15 3v18"/>
    <path d="M3 9h18"/>
    <path d="M3 15h18"/>
  </svg>
)

export default function ModeToggle() {
  const { isWorldMode, isTransitioning, transitionPhase, toggleMode } = useModeStore()

  return (
    <motion.button
      onClick={toggleMode}
      disabled={isTransitioning}
      className={`
        fixed bottom-6 right-6 z-50 
        w-16 h-16 rounded-full
        backdrop-blur-xl border-2
        flex items-center justify-center
        transition-all duration-300 ease-out
        ${isWorldMode 
          ? 'bg-black/40 border-world-accent/40 text-world-accent' 
          : 'bg-white/90 border-gray-300 text-gray-800'
        }
        ${isTransitioning ? 'scale-110' : 'hover:scale-105'}
      `}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, scale: 0, rotate: -180 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotate: 0,
        boxShadow: isTransitioning 
          ? `0 0 40px ${isWorldMode ? 'rgba(57, 255, 20, 0.6)' : 'rgba(59, 130, 246, 0.6)'}`
          : `0 0 20px ${isWorldMode ? 'rgba(57, 255, 20, 0.2)' : 'rgba(59, 130, 246, 0.2)'}`
      }}
      transition={{ 
        delay: 2, 
        duration: 0.8, 
        ease: [0.4, 0, 0.2, 1],
        boxShadow: { duration: 0.3 }
      }}
    >
      <motion.div
        animate={{ 
          rotate: transitionPhase === 'blur' ? 90 : transitionPhase === 'morph' ? 180 : 0,
          scale: transitionPhase === 'blur' ? 0.6 : transitionPhase === 'morph' ? 1.2 : 1,
          filter: transitionPhase === 'blur' ? 'blur(4px)' : 'blur(0px)'
        }}
        transition={{ 
          duration: transitionPhase === 'blur' ? 0.2 : transitionPhase === 'morph' ? 0.4 : 0.6,
          ease: [0.4, 0, 0.2, 1]
        }}
      >
        {isWorldMode ? <BuildIcon /> : <WorldIcon />}
      </motion.div>
      
      {/* Pulse rings during transition */}
      {isTransitioning && (
        <>
          <motion.div
            className={`absolute inset-0 rounded-full border-2 ${
              isWorldMode ? 'border-world-accent' : 'border-build-accent'
            }`}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <motion.div
            className={`absolute inset-0 rounded-full border-2 ${
              isWorldMode ? 'border-world-accent' : 'border-build-accent'
            }`}
            initial={{ scale: 1, opacity: 0.6 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          />
        </>
      )}
    </motion.button>
  )
}