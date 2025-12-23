import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

// Simple SVG icons to replace lucide-react
const MonitorIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
    <line x1="8" y1="21" x2="16" y2="21"/>
    <line x1="12" y1="17" x2="12" y2="21"/>
  </svg>
)

const ZapIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13,2 3,14 12,14 11,22 21,10 12,10 13,2"/>
  </svg>
)

const ThemeToggle = () => {
  const { isDark, toggleTheme, isTransitioning } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className={`fixed top-6 right-6 z-50 p-4 rounded-full border-2 backdrop-blur-sm transition-all duration-500 ${
        isDark 
          ? 'bg-street-green/20 border-street-green text-street-green hover:bg-street-green hover:text-black' 
          : 'bg-white/90 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white'
      }`}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      disabled={isTransitioning}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
    >
      <motion.div
        animate={{ rotate: isTransitioning ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? (
          <MonitorIcon />
        ) : (
          <ZapIcon />
        )}
      </motion.div>
    </motion.button>
  )
}

export default ThemeToggle