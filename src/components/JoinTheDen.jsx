import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const JoinTheDen = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [email, setEmail] = useState('')
  const [isFocused, setIsFocused] = useState(false)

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
          className="text-4xl md:text-5xl font-black font-grotesk mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          JOIN THE DEN
        </motion.h3>

        <motion.p
          className="text-white/60 mb-12 text-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          Early access. No noise.
        </motion.p>

        {/* Email form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          {/* Email input */}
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
            
            {/* Input glow effect when focused */}
            {isFocused && (
              <motion.div
                className="absolute inset-0 border-2 border-street-green pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </div>

          {/* Submit button */}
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
            
            {/* Button fill effect */}
            <motion.div
              className="absolute inset-0 bg-street-green origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </motion.form>

        {/* Disclaimer text */}
        <motion.p
          className="text-white/40 text-sm mt-6 font-mono"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
        >
          We don't spam. We build.
        </motion.p>

        {/* Ambient background effect */}
        <motion.div
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-street-orange/5 pointer-events-none blur-3xl"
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