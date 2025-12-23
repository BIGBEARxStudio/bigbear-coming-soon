import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useModeStore } from '../store/modeStore'

const BuildStatus = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [cursorVisible, setCursorVisible] = useState(true)
  const { isWorldMode } = useModeStore()

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  const worldStatus = [
    { label: "World design", status: "in progress" },
    { label: "Drops", status: "loading" },
    { label: "Experiments", status: "unstable" }
  ]

  const buildStatus = [
    { label: "src/world", status: "compiling" },
    { label: "src/drops", status: "bundling" },
    { label: "src/experiments", status: "testing" }
  ]

  const statusItems = isWorldMode ? worldStatus : buildStatus

  return (
    <section className="py-24 px-6 build-gutter" ref={ref}>
      <div className="max-w-2xl mx-auto">
        
        {/* Section divider */}
        <motion.div
          className={`
            section-divider mb-8 transition-colors duration-800
            ${isWorldMode ? 'text-world-accent' : 'text-build-accent'}
          `}
          animate={{ scaleX: isInView ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 0.1 }}
        />

        <motion.div
          className={`
            border backdrop-blur-sm transition-all duration-800 ease-out
            ${isWorldMode 
              ? 'bg-world-bg/5 border-world-text/10' 
              : 'bg-build-surface border-build-border shadow-sm'
            }
          `}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {isWorldMode ? (
            <div className="p-8">
              {/* World Mode: Original design */}
              <motion.div
                className="flex items-center gap-3 mb-8"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <h3 className="text-2xl font-bold font-world text-world-accent">
                  CURRENT STATUS
                </h3>
                <motion.div
                  className={`w-3 h-3 rounded-full bg-world-accent transition-opacity duration-200 ${
                    cursorVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </motion.div>

              <div className="space-y-6">
                {statusItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-world-text/10 last:border-b-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      delay: 0.5 + (index * 0.2), 
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  >
                    <span className="text-world-muted font-medium font-world">
                      {item.label}:
                    </span>
                    <span className="text-world-secondary font-build text-sm">
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 pt-6 border-t border-world-text/10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <div className="flex items-center gap-2 text-world-muted font-build text-sm">
                  <span>$</span>
                  <span>watching for changes...</span>
                  <motion.span
                    className="inline-block w-2 h-4 bg-world-accent ml-1"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            </div>
          ) : (
            /* Build Mode: System panel */
            <div className="p-6">
              <div className="text-xs text-build-muted mb-4 font-build">/status.jsx</div>
              
              <motion.div
                className="flex items-center gap-3 mb-6"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <span className="text-build-accent font-build">const</span>
                <span className="text-build-text font-build">buildStatus</span>
                <span className="text-build-muted font-build">=</span>
                <span className="text-build-accent font-build">{'{'}</span>
              </motion.div>

              <div className="ml-4 space-y-3 font-build text-sm">
                {statusItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      delay: 0.5 + (index * 0.2), 
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  >
                    <span className="text-build-accent">"{item.label}"</span>
                    <span className="text-build-muted">:</span>
                    <span className="text-build-text">"{item.status}"</span>
                    <span className="text-build-muted">,</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-4 font-build"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <span className="text-build-accent">{'}'}</span>
              </motion.div>

              <motion.div
                className="mt-6 pt-4 border-t border-build-border text-sm text-build-muted font-build"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.4, duration: 0.8 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-build-accent">✓</span>
                  <span>Build process running</span>
                  <motion.span
                    className={`inline-block w-2 h-4 bg-build-accent ml-1 transition-opacity duration-200 ${
                      cursorVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </div>
              </motion.div>
            </div>
          )}
        </motion.div>

        {/* Subtle glow effect */}
        <motion.div
          className={`
            absolute inset-0 blur-xl pointer-events-none transition-colors duration-800
            ${isWorldMode ? 'bg-world-accent/5' : 'bg-build-accent/5'}
          `}
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [0.8, 1.1, 0.8]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  )
}

export default BuildStatus