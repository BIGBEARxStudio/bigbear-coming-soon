import { motion, useScroll, useTransform } from 'framer-motion'

// Components
import Hero from './components/Hero'
import SignalSection from './components/SignalSection'
import BuildStatus from './components/BuildStatus'
import JoinTheDen from './components/JoinTheDen'
import Footer from './components/Footer'

function App() {
  const { scrollYProgress } = useScroll()
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <div className="relative min-h-screen bg-asphalt text-white">
      {/* Animated grain overlay */}
      <div className="grain-overlay" />
      
      {/* Subtle background gradient movement */}
      <motion.div 
        className="fixed inset-0 opacity-20 pointer-events-none"
        style={{ y: backgroundY }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-street-green/5 via-transparent to-street-orange/5" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10">
        <Hero />
        <SignalSection />
        <BuildStatus />
        <JoinTheDen />
        <Footer />
      </div>
    </div>
  )
}

export default App