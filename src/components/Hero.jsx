import { motion } from 'framer-motion'
import { useState } from 'react'

const Hero = () => {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      <div className="text-center max-w-4xl mx-auto">
        
        {/* BigBear Mascot Placeholder - Replace with actual image */}
        <motion.div
          className="w-64 h-64 mx-auto mb-12 bg-gradient-to-br from-street-green/20 to-street-orange/20 rounded-2xl flex items-center justify-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: [0, -10, 0]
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
          {/* Placeholder for BigBear mascot image */}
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
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="text-6xl md:text-8xl font-black font-grotesk mb-6 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          BIGBEAR IS{' '}
          <span className="text-street-green">
            BUILDING.
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-xl md:text-2xl text-white/70 mb-12 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          A digital streetworld for design, culture & code.
        </motion.p>

        {/* Action buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          {/* Primary button - disabled but glowing */}
          <motion.button
            className="px-8 py-4 bg-street-green/20 border-2 border-street-green/50 text-street-green font-bold text-lg rounded-none cursor-not-allowed relative overflow-hidden"
            disabled
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 30px rgba(57, 255, 20, 0.3)"
            }}
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
          >
            <span className="relative z-10">ENTER THE WORLD</span>
            <motion.div
              className="absolute inset-0 bg-street-green/10"
              animate={isHovering ? { opacity: [0.1, 0.3, 0.1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </motion.button>

          {/* Secondary button */}
          <motion.button
            className="px-8 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-none hover:border-street-orange hover:text-street-orange transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 20px rgba(255, 107, 53, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            FOLLOW THE BUILD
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
            className="w-1 h-12 bg-street-green/50 rounded-full"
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