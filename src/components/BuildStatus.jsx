import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

const BuildStatus = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [cursorVisible, setCursorVisible] = useState(true)
  const { isDark } = useTheme()

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  const statusItems = isDark 
    ? [
        { label: "World design", status: "in progress" },
        { label: "Drops", status: "loading" },
        { label: "Experiments", status: "unstable" }
      ]
    : [
        { label: "src/world", status: "compiling..." },
        { label: "src/drops", status: "bundling..." },
        { label: "src/experiments", status: "testing..." }
      ]

  return (
    <section className="py-24 px-6" ref={ref}>
      <div className="max-w-2xl mx-auto">
        <motion.div
          className={`border backdrop-blur-sm transition-all duration-800 ${
            isDark 
              ? 'bg-white/5 border-white/10' 
              : 'bg-white border-ide-border shadow-lg'
          }`}
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {isDark ? (
            <div className="p-8">
              {/* Dark mode: Original design */}
              <motion.div
                className="flex items-center gap-3 mb-8"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                <h3 className="text-2xl font-bold font-grotesk text-street-green">
                  CURRENT STATUS
                </h3>
                <motion.div
                  className={`w-3 h-3 rounded-full bg-street-green transition-opacity duration-200 ${
                    cursorVisible ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </motion.div>

              <div className="space-y-6">
                {statusItems.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ 
                      delay: 0.5 + (index * 0.2), 
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  >
                    <span className="text-white/80 font-medium">
                      {item.label}:
                    </span>
                    <span className="text-street-orange font-mono text-sm">
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 pt-6 border-t border-white/10"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <div className="flex items-center gap-2 text-white/50 font-mono text-sm">
                  <span>$</span>
                  <span>watching for changes...</span>
                  <motion.span
                    className="inline-block w-2 h-4 bg-street-green ml-1"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
              </motion.div>
            </div>
          ) : (
            /* Light mode: IDE-style interface */
            <>
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-xs text-gray-500 ml-2 font-mono">build-status.js</span>
              </div>
              
              <div className="p-6 bg-white font-mono">
                <motion.div
                  className="flex items-center gap-3 mb-6"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <span className="text-purple-600">const</span>{' '}
                  <span className="text-blue-600">buildStatus</span>{' '}
                  <span className="text-gray-600">=</span>{' '}
                  <span className="text-green-600">{'{'}</span>
                </motion.div>

                <div className="ml-4 space-y-3">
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
                      <span className="text-red-600">"{item.label}"</span>
                      <span className="text-gray-600">:</span>
                      <span className="text-green-600">"{item.status}"</span>
                      <span className="text-gray-600">,</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="mt-4"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.2, duration: 0.8 }}
                >
                  <span className="text-green-600">{'}'}</span>
                </motion.div>

                <motion.div
                  className="mt-6 pt-4 border-t border-gray-200 text-sm text-gray-500"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 1.4, duration: 0.8 }}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>Build process running...</span>
                    <motion.span
                      className={`inline-block w-2 h-4 bg-ide-accent ml-1 transition-opacity duration-200 ${
                        cursorVisible ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                </motion.div>
              </div>
            </>
          )}
        </motion.div>

        {/* Subtle glow effect */}
        <motion.div
          className={`absolute inset-0 blur-xl pointer-events-none transition-colors duration-800 ${
            isDark ? 'bg-street-green/5' : 'bg-ide-accent/5'
          }`}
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