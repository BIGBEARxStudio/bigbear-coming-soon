import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const SignalSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const signals = [
    "Not a brand.",
    "Not a drop.", 
    "A world in progress."
  ]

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
    <section className="py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto">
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
              <h2 className="text-4xl md:text-6xl font-black font-grotesk text-white/90 tracking-tight">
                {signal}
              </h2>
              
              {/* Subtle underline that appears with text */}
              <motion.div
                className="w-24 h-1 bg-street-green mx-auto mt-6"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ 
                  delay: 0.8 + (index * 0.8) + 0.5,
                  duration: 0.8,
                  ease: "easeOut"
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Ambient pulse effect */}
        <motion.div
          className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-street-green/5 pointer-events-none"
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