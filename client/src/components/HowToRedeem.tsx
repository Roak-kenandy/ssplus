import { motion } from 'framer-motion'
import { Store, QrCode, Gift, ChevronRight } from 'lucide-react'

const steps = [
  {
    icon: Store,
    number: 1,
    title: 'Visit Merchant',
    description: 'Go to any partner merchant store',
  },
  {
    icon: QrCode,
    number: 2,
    title: 'Show Coupon',
    description: 'Show your coupon code to the cashier',
  },
  {
    icon: Gift,
    number: 3,
    title: 'Enjoy Reward',
    description: 'Enjoy your reward and thank you for using SS PLUS!',
  },
]

export default function HowToRedeem() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-ss-blue/30" />
          <h2 className="text-2xl font-extrabold text-ss-navy">How to Redeem</h2>
          <div className="h-px flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-ss-blue/30" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative text-center"
            >
              {index < steps.length - 1 && (
                <ChevronRight
                  size={24}
                  className="hidden md:block absolute -right-4 top-8 text-ss-blue/30 z-10"
                />
              )}
              <div className="relative inline-flex mb-4">
                <div className="w-16 h-16 rounded-2xl bg-ss-sky flex items-center justify-center">
                  <step.icon size={28} className="text-ss-blue" />
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-ss-blue text-white text-xs font-bold flex items-center justify-center">
                  {step.number}
                </span>
              </div>
              <h3 className="font-bold text-ss-navy mb-1">{step.title}</h3>
              <p className="text-sm text-ss-grey max-w-[200px] mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
