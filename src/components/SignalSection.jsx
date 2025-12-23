import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { useModeStore } from '../store/modeStore'

const SignalSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { isWorldMode } = useModeStore()

  const worldSignals = [
    "Not a brand.",
    "Not a drop.", 
    "A world in progress."
  ]

  const buildSignals = [
    "// Initializing systems",
    "// Loading modules", 
    "// Ready for deployment"
  ]

  const signals = isWorldMode ? worldSignals : buildSignals

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.8
      }
    }
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      filter: "blur(10px)"
    },
    visible: { 
      opacity: 1, 
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  return (
    <section className="py-32 px-6 build-gutter" ref={ref}>
      <div className="max-w-4xl mx-auto">
        
        {/* Section divider */}
        <motion.div
          className={`
            section-divider mb-16 transition-colors duration-800
            ${isWorldMode ? 'text-world-accent' : 'text-build-accent'}
          `}
          animate={{ scaleX: isInView ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-16"
        >
          {signals.map((signal, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="text-center"
            >
              {isWorldMode ? (
                <>
                  <h2 className={`
                    text-4xl md:text-6xl font-black tracking-tight
                    font-world text-world-text/90 transition-all duration-800
                  `}>
                    {signal}
                  </h2>
                  
                  {/* Underline that appears with text */}
                  <motion.div
                    className="w-24 h-1 bg-world-accent mx-auto mt-6"
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ 
                      delay: 0.8 + (index * 0.8) + 0.5,
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  />
                </>
              ) : (
                <div className="max-w-2xl mx-auto">
                  <div className="text-left bg-build-surface border border-build-border p-6 font-build">
                    <div className="text-xs text-build-muted mb-3">/signals.jsx</div>
                    <motion.div
                      className="text-build-text"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : {}}
                      transition={{ 
                        delay: 0.8 + (index * 0.8),
                        duration: 2,
                        ease: "easeOut"
                      }}
                      style={{ 
                        overflow: 'hidden',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {signal}
                    </motion.div>
                    <motion.div
                      className="w-2 h-4 bg-build-accent mt-1"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ 
                        duration: 1.2, 
                        repeat: Infinity,
                        delay: 0.8 + (index * 0.8) + 2
                      }}
                    />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Ambient pulse effect */}
        <motion.div
          className={`
            absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 
            w-96 h-96 rounded-full pointer-events-none transition-colors duration-800
            ${isWorldMode ? 'bg-world-accent/5' : 'bg-build-accent/5'}
          `}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  )
}

export default SignalSection