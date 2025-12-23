import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useModeStore } from '../store/modeStore'

const Footer = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const { isWorldMode } = useModeStore()

  return (
    <footer className={`
      py-16 px-6 border-t transition-colors duration-800 build-gutter
      ${isWorldMode ? 'border-world-text/10' : 'border-build-border'}
    `} ref={ref}>
      <div className="max-w-6xl mx-auto">
        
        {/* Animated divider line */}
        <motion.div
          className={`
            w-full h-px mx-auto mb-8 transition-colors duration-800
            ${isWorldMode 
              ? 'bg-gradient-to-r from-transparent via-world-accent to-transparent'
              : 'bg-gradient-to-r from-transparent via-build-accent to-transparent'
            }
          `}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />

        {/* Footer content */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {isWorldMode ? (
            <p className="text-world-muted/50 font-build text-sm tracking-wider">
              © BIGBEAR — STREETWORLD IN CONSTRUCTION
            </p>
          ) : (
            <div className="font-build text-sm text-build-muted">
              <div className="text-xs mb-1">/footer.jsx</div>
              <div>// © BIGBEAR — Development Environment</div>
            </div>
          )}
          
          {/* Subtle pulsing dot */}
          <motion.div
            className={`
              w-2 h-2 rounded-full mx-auto mt-4 transition-colors duration-800
              ${isWorldMode ? 'bg-world-accent' : 'bg-build-accent'}
            `}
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
          className={`
            text-center mt-8 opacity-0 hover:opacity-30 transition-opacity duration-1000 cursor-default
            ${isWorldMode ? 'text-world-text/20' : 'text-build-muted/30'}
          `}
          whileHover={{ opacity: 0.3 }}
        >
          <p className="font-build text-xs">
            {isWorldMode 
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