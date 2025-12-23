import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const JoinTheDen = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [email, setEmail] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const { isDark } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    // No backend logic - just UI feedback
    console.log('Email submitted:', email)
  }

  return (
    <section className="py-32 px-6" ref={ref}>
      <div className="max-w-xl mx-auto text-center">
        
        {/* Section title */}
        <motion.h3
          className={`text-4xl md:text-5xl font-black font-grotesk mb-4 transition-colors duration-800 ${
            isDark ? 'text-white' : 'text-ide-text'
          }`}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {isDark ? "JOIN THE DEN" : "// Subscribe"}
        </motion.h3>

        <motion.p
          className={`mb-12 text-lg transition-colors duration-800 ${
            isDark ? 'text-white/60' : 'text-gray-600'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          {isDark ? "Early access. No noise." : "Get notified when we ship."}
        </motion.p>

        {/* Email form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          {isDark ? (
            /* Dark mode: Original design */
            <>
              <div className="relative">
                <motion.input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="your.email@domain.com"
                  className="w-full px-6 py-4 bg-white/5 border-2 border-white/20 text-white placeholder-white/40 font-mono text-lg focus:outline-none focus:border-street-green transition-all duration-300"
                  whileFocus={{ 
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(57, 255, 20, 0.2)"
                  }}
                />
                
                {isFocused && (
                  <motion.div
                    className="absolute inset-0 border-2 border-street-green pointer-events-none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </div>

              <motion.button
                type="submit"
                className="w-full px-8 py-4 bg-street-green/20 border-2 border-street-green text-street-green font-bold text-lg hover:bg-street-green hover:text-black transition-all duration-300 relative overflow-hidden group"
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(57, 255, 20, 0.3)"
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">JOIN THE DEN</span>
                
                <motion.div
                  className="absolute inset-0 bg-street-green origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </>
          ) : (
            /* Light mode: IDE-style form */
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-xs text-gray-500 ml-2 font-mono">newsletter.js</span>
              </div>
              
              <div className="p-6 bg-white">
                <div className="font-mono text-sm mb-4">
                  <span className="text-purple-600">function</span>{' '}
                  <span className="text-blue-600">subscribe</span>
                  <span className="text-gray-600">(</span>
                  <span className="text-red-600">email</span>
                  <span className="text-gray-600">) {'{'}</span>
                </div>
                
                <div className="ml-4 space-y-4">
                  <motion.input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="user@example.com"
                    className="w-full px-4 py-3 border-2 border-ide-border text-ide-text placeholder-gray-400 font-mono text-sm focus:outline-none focus:border-ide-accent transition-all duration-300 bg-gray-50"
                    whileFocus={{ 
                      scale: 1.01,
                      boxShadow: "0 0 15px rgba(3, 102, 214, 0.1)"
                    }}
                  />
                  
                  <motion.button
                    type="submit"
                    className="w-full px-6 py-3 bg-ide-accent text-white font-mono text-sm hover:bg-blue-700 transition-all duration-300 relative overflow-hidden"
                    whileHover={{ 
                      scale: 1.01,
                      boxShadow: "0 0 20px rgba(3, 102, 214, 0.2)"
                    }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <span className="relative z-10">execute()</span>
                  </motion.button>
                </div>
                
                <div className="font-mono text-sm mt-4">
                  <span className="text-gray-600">{'}'}</span>
                </div>
              </div>
            </div>
          )}
        </motion.form>

        {/* Disclaimer text */}
        <motion.p
          className={`text-sm mt-6 font-mono transition-colors duration-800 ${
            isDark ? 'text-white/40' : 'text-gray-500'
          }`}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {isDark ? "We don't spam. We build." : "// No spam, just updates"}
        </motion.p>

        {/* Ambient background effect */}
        <motion.div
          className={`absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none blur-3xl transition-colors duration-800 ${
            isDark ? 'bg-street-orange/5' : 'bg-ide-accent/5'
          }`}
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