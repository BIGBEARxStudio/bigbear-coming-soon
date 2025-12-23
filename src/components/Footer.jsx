import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const Footer = () => {
  const { isDark } = useTheme()

  return (
    <footer className={`py-16 px-6 border-t transition-colors duration-800 ${
      isDark ? 'border-white/10' : 'border-ide-border'
    }`}>
      <div className="max-w-6xl mx-auto">
        
        {/* Animated divider line */}
        <motion.div
          className={`w-full h-px mx-auto mb-8 transition-colors duration-800 ${
            isDark 
              ? 'bg-gradient-to-r from-transparent via-street-green to-transparent'
              : 'bg-gradient-to-r from-transparent via-ide-accent to-transparent'
          }`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeOut" }}
        />

        {/* Footer content */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className={`font-mono text-sm tracking-wider transition-colors duration-800 ${
            isDark ? 'text-white/50' : 'text-gray-500'
          }`}>
            {isDark 
              ? "© BIGBEAR — STREETWORLD IN CONSTRUCTION"
              : "// © BIGBEAR — Development Environment"
            }
          </p>
          
          {/* Subtle pulsing dot */}
          <motion.div
            className={`w-2 h-2 rounded-full mx-auto mt-4 transition-colors duration-800 ${
              isDark ? 'bg-street-green' : 'bg-ide-accent'
            }`}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Hidden easter egg - subtle text that appears on hover */}
        <motion.div
          className={`text-center mt-8 opacity-0 hover:opacity-30 transition-opacity duration-1000 cursor-default ${
            isDark ? 'text-white/20' : 'text-gray-300'
          }`}
          whileHover={{ opacity: 0.3 }}
        >
          <p className="font-mono text-xs">
            {isDark 
              ? "This page is not waiting. It's watching."
              : "// TODO: Launch when ready"
            }
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer