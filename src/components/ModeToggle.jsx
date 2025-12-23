import { motion } from 'framer-motion'
import { useModeStore } from '../store/modeStore'

// Reality shift icons
const WorldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
    <path d="M2 12h20"/>
  </svg>
)

const BuildIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
    <line x1="9" y1="9" x2="15" y2="15"/>
    <line x1="15" y1="9" x2="9" y2="15"/>
  </svg>
)

export default function ModeToggle() {
  const { isWorldMode, isTransitioning, toggleMode } = useModeStore()

  return (
    <motion.button
      onClick={toggleMode}
      disabled={isTransitioning}
      className={`
        fixed bottom-6 right-6 z-50 
        w-14 h-14 rounded-full
        backdrop-blur-md border
        flex items-center justify-center
        transition-all duration-800 ease-out
        ${isWorldMode 
          ? 'bg-world-bg/20 border-world-accent/30 text-world-accent hover:bg-world-accent/10' 
          : 'bg-build-surface/80 border-build-border text-build-accent hover:bg-build-accent/5'
        }
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      <motion.div
        animate={{ 
          rotate: isTransitioning ? 180 : 0,
          scale: isTransitioning ? 0.8 : 1
        }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        {isWorldMode ? <BuildIcon /> : <WorldIcon />}
      </motion.div>
      
      {/* Glow effect */}
      <motion.div
        className={`
          absolute inset-0 rounded-full blur-md -z-10
          ${isWorldMode ? 'bg-world-accent/20' : 'bg-build-accent/20'}
        `}
        animate={{
          opacity: [0.5, 0.8, 0.5],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.button>
  )
}