import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useModeStore } from '../store/modeStore'

const JoinTheDen = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [email, setEmail] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const { isWorldMode } = useModeStore()

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend logic - just UI feedback
    console.log('Email submitted:', email)
  }

  return (
    <section className="py-32 px-6 build-gutter" ref={ref}>
      <div className="max-w-xl mx-auto text-center">
        
        {/* Section divider */}
        <motion.div
          className={`
            section-divider mb-16 transition-colors duration-800
            ${isWorldMode ? 'text-world-accent' : 'text-build-accent'}
          `}
          animate={{ scaleX: isInView ? 1 : 0 }}
          transition={{ duration: 1.5, delay: 0.1 }}
        />
        
        {/* Section title */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {isWorldMode ? (
            <h3 className="text-4xl md:text-5xl font-black font-world">
              JOIN THE DEN
            </h3>
          ) : (
            <div className="font-build text-left max-w-sm mx-auto">
              <div className="text-xs text-build-muted mb-2">/subscribe.jsx</div>
              <div className="text-build-accent text-lg">{'>'} newsletter.init()</div>
            </div>
          )}
        </motion.div>

        <motion.p
          className={`
            mb-12 text-lg transition-all duration-800
            ${isWorldMode 
              ? 'text-world-muted font-world' 
              : 'text-build-muted font-build text-sm'
            }
          `}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          {isWorldMode ? "Early access. No noise." : "// Get notified when we ship"}
        </motion.p>

        {/* Email form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          {isWorldMode ? (
            /* World Mode: Original design */
            <>
              <div className="relative">
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="your.email@domain.com"
                  className={`
                    w-full px-6 py-4 border-2 text-lg font-build
                    focus:outline-none transition-all duration-300
                    bg-world-bg/5 border-world-text/20 text-world-text placeholder-world-muted/40
                    focus:border-world-accent
                  `}
                  whileFocus={{ 
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(57, 255, 20, 0.2)"
                  }}
                />
                
                {isFocused && (
                  <motion.div
                    className="absolute inset-0 border-2 border-world-accent pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </div>

              <motion.button
                type="submit"
                className={`
                  w-full px-8 py-4 border-2 font-bold text-lg
                  transition-all duration-300 relative overflow-hidden group font-world
                  bg-world-accent/20 border-world-accent text-world-accent
                  hover:bg-world-accent hover:text-world-bg
                `}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(57, 255, 20, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">JOIN THE DEN</span>
                
                <motion.div
                  className="absolute inset-0 bg-world-accent origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </>
          ) : (
            /* Build Mode: System panel */
            <div className="bg-build-surface border border-build-border p-6 text-left">
              <div className="text-xs text-build-muted mb-4 font-build">/form.jsx</div>
              
              <div className="font-build text-sm mb-4">
                <span className="text-build-accent">function</span>{' '}
                <span className="text-build-text">subscribe</span>
                <span className="text-build-muted">(</span>
                <span className="text-build-accent">email</span>
                <span className="text-build-muted">) {'{'}</span>
              </div>
              
              <div className="ml-4 space-y-4">
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="user@example.com"
                  className={`
                    w-full px-4 py-3 border-2 font-build text-sm
                    focus:outline-none transition-all duration-300 bg-build-bg
                    border-build-border text-build-text placeholder-build-muted
                    focus:border-build-accent
                  `}
                  whileFocus={{ 
                    scale: 1.01,
                    boxShadow: "0 0 15px rgba(59, 130, 246, 0.1)"
                  }}
                />
                
                <motion.button
                  type="submit"
                  className={`
                    w-full px-6 py-3 font-build text-sm
                    transition-all duration-300 relative overflow-hidden
                    bg-build-accent text-white hover:bg-blue-700
                  `}
                  whileHover={{ 
                    scale: 1.01,
                    boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)"
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="relative z-10">execute()</span>
                </motion.button>
              </div>
              
              <div className="font-build text-sm mt-4">
                <span className="text-build-muted">{'}'}</span>
              </div>
            </div>
          )}
        </motion.form>

        {/* Disclaimer text */}
        <motion.p
          className={`
            text-sm mt-6 font-build transition-colors duration-800
            ${isWorldMode ? 'text-world-muted/40' : 'text-build-muted'}
          `}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {isWorldMode ? "We don't spam. We build." : "// No spam, just updates"}
        </motion.p>

        {/* Ambient background effect */}
        <motion.div
          className={`
            absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 
            w-80 h-80 rounded-full pointer-events-none blur-3xl transition-colors duration-800
            ${isWorldMode ? 'bg-world-secondary/5' : 'bg-build-accent/5'}
          `}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </section>
  )
}

export default JoinTheDen