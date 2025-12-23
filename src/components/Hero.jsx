import { motion } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false)
  const { isDark } = useTheme()

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="text-center max-w-4xl mx-auto">
        
        {/* BigBear Mascot / IDE Window */}
        <motion.div
          className={`w-64 h-64 mx-auto mb-12 rounded-2xl flex items-center justify-center relative overflow-hidden transition-all duration-800 ${
            isDark 
              ? 'bg-gradient-to-br from-street-green/20 to-street-orange/20' 
              : 'bg-white border border-ide-border shadow-lg'
          }`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: isDark ? [0, -10, 0] : 0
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
          {isDark ? (
            <>
              {/* Dark mode: BigBear mascot */}
              <div className="text-6xl font-black text-white/30 select-none">
                🐻
              </div>
              
              {/* Subtle breathing glow effect */}
              <motion.div
                className="absolute inset-0 bg-street-green/10 rounded-2xl"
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
            /* Light mode: IDE window */
            <div className="w-full h-full">
              {/* IDE header */}
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
                <span className="text-xs text-gray-500 ml-2 font-mono">bigbear.dev</span>
              </div>
              
              {/* IDE content */}
              <div className="p-4 bg-white h-full flex flex-col justify-center font-mono text-xs">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="text-gray-400">1</div>
                  <div className="text-gray-400">2</div>
                  <div className="text-gray-400">3</div>
                  <motion.div 
                    className="text-ide-accent"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1, duration: 2 }}
                  >
                    <span className="text-purple-600">const</span>{' '}
                    <span className="text-blue-600">bigbear</span> = {'{'}
                  </motion.div>
                  <div className="ml-4 text-gray-600">building: true</div>
                  <div className="text-ide-accent">{'}'}</div>
                </motion.div>
              </div>
            </div>
          )}
        </motion.div>

        {/* Main headline with typing effect in light mode */}
        <motion.h1
          className={`text-6xl md:text-8xl font-black font-grotesk mb-6 tracking-tight transition-colors duration-800 ${
            isDark ? 'text-white' : 'text-ide-text'
          }`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {isDark ? (
            <>
              BIGBEAR IS{' '}
              <span className="text-street-green">
                BUILDING.
              </span>
            </>
          ) : (
            <motion.div
              className="font-mono text-4xl md:text-6xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
            >
              <span className="text-purple-600">{'>'}</span>{' '}
              <motion.span
                className="typing-animation border-ide-accent"
                initial={{ width: 0 }}
                animate={{ width: "auto" }}
                transition={{ delay: 2, duration: 3 }}
              >
                BIGBEAR.initialize()
              </motion.span>
            </motion.div>
          )}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className={`text-xl md:text-2xl mb-12 font-medium transition-colors duration-800 ${
            isDark ? 'text-white/70' : 'text-gray-600'
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          {isDark 
            ? "A digital streetworld for design, culture & code."
            : "// Building a digital streetworld for design, culture & code"
          }
        </motion.p>

        {/* Action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {/* Primary button */}
          <motion.button
            className={`px-8 py-4 border-2 font-bold text-lg rounded-none cursor-not-allowed relative overflow-hidden transition-all duration-800 ${
              isDark 
                ? 'bg-street-green/20 border-street-green/50 text-street-green'
                : 'bg-ide-accent/10 border-ide-accent/50 text-ide-accent'
            }`}
            disabled
            whileHover={{ 
              scale: 1.05,
              boxShadow: isDark 
                ? "0 0 30px rgba(57, 255, 20, 0.3)"
                : "0 0 30px rgba(3, 102, 214, 0.3)"
            }}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <span className="relative z-10">
              {isDark ? "ENTER THE WORLD" : "npm run dev"}
            </span>
            <motion.div
              className={`absolute inset-0 ${
                isDark ? 'bg-street-green/10' : 'bg-ide-accent/10'
              }`}
              animate={isHovering ? { opacity: [0.1, 0.3, 0.1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.button>

          {/* Secondary button */}
          <motion.button
            className={`px-8 py-4 border-2 font-bold text-lg rounded-none transition-all duration-800 ${
              isDark 
                ? 'border-white/30 text-white hover:border-street-orange hover:text-street-orange'
                : 'border-gray-400 text-gray-700 hover:border-ide-accent hover:text-ide-accent'
            }`}
            whileHover={{ 
              scale: 1.05,
              boxShadow: isDark 
                ? "0 0 20px rgba(255, 107, 53, 0.2)"
                : "0 0 20px rgba(3, 102, 214, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            {isDark ? "FOLLOW THE BUILD" : "git clone bigbear"}
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <motion.div
            className={`w-1 h-12 rounded-full transition-colors duration-800 ${
              isDark ? 'bg-street-green/50' : 'bg-ide-accent/50'
            }`}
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