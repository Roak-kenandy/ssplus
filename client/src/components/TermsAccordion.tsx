import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TermsAccordion() {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white border-t border-slate-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-sm font-semibold text-ss-navy hover:text-ss-blue transition-colors"
      >
        Terms & Conditions
        <ChevronDown
          size={18}
          className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-6 text-sm text-ss-grey leading-relaxed space-y-2">
              <p>• Each QR code prize can only be redeemed once per device.</p>
              <p>• Prizes must be claimed within 30 days of scanning the QR code.</p>
              <p>• Valid identification is required when collecting physical prizes at partner merchants.</p>
              <p>• SS PLUS reserves the right to verify eligibility and modify promotion terms.</p>
              <p>• Travel packages are subject to availability and blackout dates.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
