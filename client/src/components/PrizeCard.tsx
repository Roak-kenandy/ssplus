import { useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Gift, Ticket, ChevronRight, ShieldCheck, Copy, Check, Sparkles } from 'lucide-react'
import type { Prize } from '../data/prizes'
import type { RedemptionRecord } from '../lib/redemption'

interface PrizeCardProps {
  prize: Prize
  record: RedemptionRecord
  onClaim: () => void
}

export default function PrizeCard({ prize, record, onClaim }: PrizeCardProps) {
  const [claimed, setClaimed] = useState(record.claimed)
  const [copied, setCopied] = useState(false)
  const [claiming, setClaiming] = useState(false)

  const handleClaim = async () => {
    setClaiming(true)
    await new Promise((r) => setTimeout(r, 800))
    onClaim()
    setClaimed(true)
    setClaiming(false)

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.55 },
      colors: ['#00A3E0', '#003B5C', '#F5C542', '#FFFFFF'],
    })
  }

  const copyCode = () => {
    navigator.clipboard.writeText(record.couponCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="reward-card rounded-3xl overflow-hidden max-w-lg mx-auto shadow-lg shadow-ss-blue/5"
    >
      {/* Celebration header */}
      <div className="gradient-hero px-6 py-5 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%)]" />
        <div className="relative flex items-center justify-center gap-2">
          <Sparkles size={18} className="text-yellow-300" />
          <p className="text-white font-bold text-lg tracking-wide">
            Congratulations!
          </p>
          <Sparkles size={18} className="text-yellow-300" />
        </div>
        <p className="relative text-white/80 text-sm mt-1">You have won a prize</p>
      </div>

      {/* Product showcase */}
      <div className="bg-ss-sky/50 px-6 pt-8 pb-7 flex flex-col items-center relative">
        <span className="absolute top-4 right-4 bg-white text-ss-navy text-sm font-bold px-3 py-1.5 rounded-full border border-ss-border shadow-sm">
          {prize.value}
        </span>
        <div className="bg-white rounded-2xl p-5 shadow-md border border-white/80 w-full flex justify-center">
          <img
            src={prize.image}
            alt={prize.name}
            className="max-h-44 w-auto object-contain"
          />
        </div>
      </div>

      {/* Details + action */}
      <div className="px-6 sm:px-8 py-7 bg-white">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl bg-ss-sky flex items-center justify-center shrink-0 mt-0.5">
            <Gift size={22} className="text-ss-blue" />
          </div>
          <div>
            <p className="text-ss-grey text-sm font-medium mb-0.5">Your Prize</p>
            <h1 className="text-2xl sm:text-[1.7rem] font-extrabold text-ss-navy leading-tight">
              {prize.shortName}
            </h1>
          </div>
        </div>

        <p className="text-ss-grey text-base leading-relaxed mb-7 pl-14">
          {prize.description}
        </p>

        {claimed ? (
          <div className="space-y-5">
            <div className="coupon-box p-5">
              <p className="text-ss-navy font-bold text-sm mb-3 text-center">
                Your Coupon Code
              </p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <p className="font-mono font-bold text-xl sm:text-2xl text-ss-blue-dark tracking-wide break-all text-center">
                  {record.couponCode}
                </p>
                <button
                  onClick={copyCode}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-ss-border hover:border-ss-blue transition-colors text-sm font-semibold text-ss-navy shrink-0"
                  aria-label="Copy coupon code"
                >
                  {copied ? (
                    <>
                      <Check size={18} className="text-ss-success" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={18} className="text-ss-blue" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 text-base text-ss-success font-semibold">
              <ShieldCheck size={20} />
              Prize claimed successfully!
            </div>
          </div>
        ) : (
          <>
            <button
              onClick={handleClaim}
              disabled={claiming}
              className="btn-primary w-full flex items-center justify-between px-6 shadow-md shadow-ss-blue-dark/20"
            >
              <span className="flex items-center gap-3">
                <Ticket size={22} />
                {claiming ? 'Please wait...' : 'Claim Your Prize'}
              </span>
              <ChevronRight size={22} />
            </button>

            <p className="flex items-center justify-center gap-2 text-sm text-ss-grey mt-5 font-medium">
              <ShieldCheck size={16} className="text-ss-blue shrink-0" />
              Show this coupon at any partner store
            </p>
          </>
        )}
      </div>
    </motion.div>
  )
}
