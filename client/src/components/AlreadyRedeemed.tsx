import { motion } from 'framer-motion'
import { AlertCircle, Clock, Lock } from 'lucide-react'
import type { Prize } from '../data/prizes'

interface AlreadyRedeemedProps {
  prize: Prize
  redeemedAt?: string
  couponCode?: string
}

export default function AlreadyRedeemed({ prize, redeemedAt, couponCode }: AlreadyRedeemedProps) {
  const date = redeemedAt
    ? new Date(redeemedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="reward-card rounded-3xl overflow-hidden max-w-lg mx-auto shadow-lg shadow-ss-blue/5"
    >
      <div className="alert-warning mx-6 mt-6 px-5 py-4 flex items-start gap-3">
        <AlertCircle size={24} className="text-ss-warning shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-ss-navy text-base">Already Redeemed</p>
          <p className="text-ss-grey text-sm mt-1 leading-relaxed">
            This reward was already used on this device.
          </p>
        </div>
      </div>

      <div className="px-6 sm:px-8 py-6">
        <div className="bg-ss-grey-light rounded-2xl p-6 mb-5 flex justify-center border border-ss-border">
          <img
            src={prize.image}
            alt={prize.name}
            className="max-h-32 w-auto object-contain opacity-40 grayscale"
          />
        </div>

        <div className="bg-ss-sky/30 rounded-2xl p-5 border-2 border-ss-border mb-5 space-y-4">
          <div>
            <p className="text-ss-grey text-sm font-semibold mb-1">Your Prize</p>
            <p className="font-bold text-ss-navy text-lg">{prize.shortName}</p>
          </div>
          {couponCode && (
            <div>
              <p className="text-ss-grey text-sm font-semibold mb-1">Coupon Code</p>
              <p className="font-mono font-bold text-lg text-ss-blue-dark tracking-wide break-all">
                {couponCode}
              </p>
            </div>
          )}
        </div>

        {date && (
          <div className="flex items-center gap-2 text-sm text-ss-grey mb-6">
            <Clock size={16} className="shrink-0" />
            <span>Redeemed on {date}</span>
          </div>
        )}

        <div className="w-full btn-secondary flex items-center justify-center gap-2 cursor-not-allowed opacity-70">
          <Lock size={18} />
          Redemption Complete
        </div>

        <p className="text-sm text-ss-grey text-center mt-5 leading-relaxed">
          Each device can only use each QR code one time.
        </p>
      </div>
    </motion.div>
  )
}
