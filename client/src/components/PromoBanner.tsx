import { motion } from 'framer-motion'

export default function PromoBanner() {
  return (
    <section id="promotions" className="py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ss-red via-red-600 to-red-700 p-8 sm:p-10"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-white" />
            <div className="absolute right-20 top-0 w-32 h-32 rounded-full bg-white/50" />
          </div>

          <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
            <div>
              <p className="text-white/70 text-sm font-semibold mb-1">Partner Promotion</p>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                Refresh and Enjoy the Feeling
              </h3>
              <p className="text-white/80 text-sm mb-5 max-w-sm">
                Exclusive partner deals when you redeem your SS PLUS rewards at participating stores.
              </p>
              <button className="bg-white text-ss-red font-bold text-sm px-6 py-2.5 rounded-full hover:shadow-lg transition-shadow">
                Learn More →
              </button>
            </div>
            <div className="flex justify-center sm:justify-end">
              <div className="text-8xl drop-shadow-2xl">🥤</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
