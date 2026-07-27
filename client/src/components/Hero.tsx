import { motion } from 'framer-motion'
import { Gift, Sparkles } from 'lucide-react'

export default function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-300 rounded-full animate-float" />
        <div className="absolute top-20 right-20 w-3 h-3 bg-white rounded-full animate-float-delayed" />
        <div className="absolute bottom-20 left-1/4 w-5 h-5 bg-yellow-200 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-200 rounded-full animate-float-delayed" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-yellow-300" />
              <span className="text-white/90 text-sm font-semibold tracking-wide">
                Scan • Pay • Win
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              Win Big with<br />SS PLUS!
            </h1>
            <p className="text-white/80 text-lg max-w-md leading-relaxed">
              Use SS PLUS and stand a chance to win amazing rewards every time you scan!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="w-48 h-48 sm:w-56 sm:h-56 bg-white/20 rounded-3xl backdrop-blur-sm flex items-center justify-center animate-float">
                <Gift size={80} className="text-white drop-shadow-lg" strokeWidth={1.5} />
              </div>
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-ss-navy text-white text-xs font-bold px-3 py-2 rounded-full shadow-lg"
              >
                Great Rewards Await!
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
