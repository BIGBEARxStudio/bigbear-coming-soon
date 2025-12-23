import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        
        {/* Animated divider line */}
        <motion.div
          className="w-full h-px bg-gradient-to-r from-transparent via-street-green to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeOut" }}
        />

        {/* Footer content */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-white/50 font-mono text-sm tracking-wider">
            © BIGBEAR — STREETWORLD IN CONSTRUCTION
          </p>
          
          {/* Subtle pulsing dot */}
          <motion.div
            className="w-2 h-2 bg-street-green rounded-full mx-auto mt-4"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Hidden easter egg - subtle text that appears on hover */}
        <motion.div
          className="text-center mt-8 opacity-0 hover:opacity-30 transition-opacity duration-1000 cursor-default"
          whileHover={{ opacity: 0.3 }}
        >
          <p className="text-white/20 font-mono text-xs">
            This page is not waiting. It's watching.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer