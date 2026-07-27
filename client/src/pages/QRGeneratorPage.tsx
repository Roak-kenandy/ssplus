import { useMemo, useState } from 'react'
import { Download, Printer, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import QRCodeDisplay from '../components/QRCodeDisplay'
import { PRIZES } from '../data/prizes'
import { buildScanUrl } from '../config/paths'
import { resetDevice } from '../lib/redemption'
import { clearDeviceIdCache } from '../lib/deviceFingerprint'

export default function QRGeneratorPage() {
  const baseUrl = useMemo(() => window.location.origin, [])
  const [resetMessage, setResetMessage] = useState('')

  const handlePrint = () => window.print()

  const handleResetDevice = async () => {
    try {
      const deleted = await resetDevice()
      clearDeviceIdCache()
      setResetMessage(
        deleted > 0
          ? `Reset complete. ${deleted} redemption(s) removed.`
          : 'Reset complete. No redemptions found for this device.'
      )
      setTimeout(() => setResetMessage(''), 5000)
    } catch {
      setResetMessage('Reset failed. Make sure the API server is running.')
      setTimeout(() => setResetMessage(''), 5000)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-ss-grey-light">
      <div className="h-1 gradient-hero w-full" />
      <header className="bg-white border-b-2 border-ss-border px-5 h-[4.5rem] flex items-center justify-between max-w-6xl mx-auto w-full">
        <Logo size="md" />
        <Link
          to="/"
          className="text-sm font-semibold text-ss-grey hover:text-ss-blue transition-colors"
        >
          Back to Home
        </Link>
      </header>

      <main className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center mb-10">
            <p className="text-ss-blue text-sm font-bold mb-2">Admin Panel</p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ss-navy mb-3">
              QR Code Generator
            </h1>
            <p className="text-ss-grey text-base max-w-lg mx-auto leading-relaxed">
              Print these QR codes for your campaign. Each code unlocks a unique surprise reward.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 mb-10 print:hidden">
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={handlePrint}
                className="btn-primary inline-flex items-center gap-2 px-6"
              >
                <Printer size={20} />
                Print All QR Codes
              </button>
              <button
                onClick={handleResetDevice}
                className="btn-secondary inline-flex items-center gap-2 px-6"
              >
                <RotateCcw size={20} />
                Reset This Device
              </button>
            </div>
            {resetMessage && (
              <p className="text-base text-ss-success font-semibold">{resetMessage}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRIZES.map((prize) => {
              const scanUrl = buildScanUrl(baseUrl, prize.scanToken)

              return (
                <div
                  key={prize.id}
                  className="reward-card rounded-3xl p-6 print:break-inside-avoid flex flex-col items-center"
                >
                  <div className="flex items-center gap-3 mb-6 w-full">
                    <span className="text-2xl">{prize.icon}</span>
                    <div>
                      <h3 className="font-bold text-ss-navy text-base">{prize.shortName}</h3>
                      <p className="text-sm text-ss-blue font-semibold">{prize.value}</p>
                    </div>
                  </div>

                  <QRCodeDisplay value={scanUrl} showLabel />

                  <p className="text-[10px] text-ss-grey text-center break-all mt-4 mb-3 font-mono leading-relaxed w-full">
                    {scanUrl}
                  </p>

                  <a
                    href={scanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="print:hidden flex items-center justify-center gap-2 text-sm font-semibold text-ss-blue hover:text-ss-blue-dark transition-colors py-2"
                  >
                    <Download size={16} />
                    Test Scan
                  </a>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      <footer className="py-6 text-center border-t-2 border-ss-border bg-white print:hidden">
        <p className="text-sm text-ss-grey">© 2026 SS PLUS · Admin Panel</p>
      </footer>
    </div>
  )
}
