import { motion, useInView } from 'framer-motion'
import { useState, useRef } from 'react'
import { useModeStore } from '../store/modeStore'

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false)
  const { isWorldMode } = useModeStore()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <section ref={ref} className="min-h-screen flex items-center justify-center px-6 relative build-gutter">
      <div className="text-center max-w-4xl mx-auto">
        
        {/* BigBear Mascot Container - Replace with actual image */}
        <motion.div
          className={`
            w-64 h-64 mx-auto mb-12 rounded-2xl flex items-center justify-center relative overflow-hidden
            transition-all duration-800 ease-out
            ${isWorldMode 
              ? 'bg-gradient-to-br from-world-accent/20 to-world-secondary/20' 
              : 'bg-build-surface border border-build-border shadow-sm'
            }
          `}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: isInView ? 1 : 0, 
            scale: isInView ? 1 : 0.8,
            y: isWorldMode ? [0, -10, 0] : 0
          }}
          transition={{ 
            duration: 1.2,
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          {isWorldMode ? (
            <>
              {/* World Mode: BigBear mascot placeholder */}
              <div className="text-6xl font-black text-world-muted select-none">
                🐻
              </div>
              
              {/* Breathing glow effect */}
              <motion.div
                className="absolute inset-0 bg-world-accent/10 rounded-2xl"
                animate={{ 
                  opacity: [0.1, 0.3, 0.1],
                  scale: [1, 1.05, 1]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </>
          ) : (
            /* Build Mode: System panel */
            <div className="w-full h-full p-6 font-build">
              <div className="text-xs text-build-muted mb-2">/mascot.jsx</div>
              <div className="space-y-2 text-xs">
                <div className="text-build-accent">const BigBear = () => {`{`}</div>
                <div className="ml-4 text-build-text">return mascot</div>
                <div className="text-build-accent">{`}`}</div>
              </div>
              <motion.div
                className="w-2 h-3 bg-build-accent mt-2"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
            </div>
          )}
        </motion.div>

        {/* Main headline */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {isWorldMode ? (
            <h1 className={`
              text-6xl md:text-8xl font-black tracking-tight
              font-world transition-all duration-800
            `}>
              BIGBEAR IS{' '}
              <span className="text-world-accent">
                BUILDING.
              </span>
            </h1>
          ) : (
            <div className="font-build text-2xl md:text-4xl space-y-2">
              <div className="text-build-muted text-sm">/world.jsx</div>
              <div className="text-build-accent">
                {'>'} BIGBEAR.initialize()
              </div>
            </div>
          )}
        </motion.div>

        {/* Subtext */}
        <motion.p
          className={`
            text-xl md:text-2xl mb-12 font-medium transition-all duration-800
            ${isWorldMode 
              ? 'text-world-muted font-world' 
              : 'text-build-muted font-build text-sm'
            }
          `}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {isWorldMode 
            ? "A digital streetworld for design, culture & code."
            : "// Building a digital streetworld for design, culture & code"
          }
        </motion.p>

        {/* Action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {/* Primary button */}
          <motion.button
            className={`
              px-8 py-4 border-2 font-bold text-lg rounded-none cursor-not-allowed relative overflow-hidden
              transition-all duration-800 ease-out
              ${isWorldMode 
                ? 'bg-world-accent/20 border-world-accent/50 text-world-accent font-world'
                : 'bg-build-accent/10 border-build-accent/50 text-build-accent font-build text-sm'
              }
            `}
            disabled
            whileHover={{ 
              scale: 1.05,
              boxShadow: isWorldMode 
                ? "0 0 30px rgba(57, 255, 20, 0.3)"
                : "0 0 30px rgba(59, 130, 246, 0.3)"
            }}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <span className="relative z-10">
              {isWorldMode ? "ENTER THE WORLD" : "npm run dev"}
            </span>
            <motion.div
              className={`
                absolute inset-0 
                ${isWorldMode ? 'bg-world-accent/10' : 'bg-build-accent/10'}
              `}
              animate={isHovering ? { opacity: [0.1, 0.3, 0.1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.button>

          {/* Secondary button */}
          <motion.button
            className={`
              px-8 py-4 border-2 font-bold text-lg rounded-none transition-all duration-800
              ${isWorldMode 
                ? 'border-world-muted/30 text-world-muted hover:border-world-secondary hover:text-world-secondary font-world'
                : 'border-build-border text-build-muted hover:border-build-accent hover:text-build-accent font-build text-sm'
              }
            `}
            whileHover={{ 
              scale: 1.05,
              boxShadow: isWorldMode 
                ? "0 0 20px rgba(255, 107, 53, 0.2)"
                : "0 0 20px rgba(59, 130, 246, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            {isWorldMode ? "FOLLOW THE BUILD" : "git clone bigbear"}
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: isInView ? 1 : 0 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className={`
              w-1 h-12 rounded-full transition-colors duration-800
              ${isWorldMode ? 'bg-world-accent/50' : 'bg-build-accent/50'}
            `}
            animate={{ 
              scaleY: [1, 0.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default Hero