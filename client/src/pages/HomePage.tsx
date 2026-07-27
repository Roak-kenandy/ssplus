import Logo from '../components/Logo'
import PageShell from '../components/PageShell'
import MinimalFooter from '../components/MinimalFooter'
import { QrCode } from 'lucide-react'

export default function HomePage() {
  return (
    <PageShell>
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="text-center max-w-md">
          <div className="mb-8">
            <Logo size="lg" linkToHome={false} />
          </div>

          <div className="w-20 h-20 rounded-2xl bg-ss-sky border-2 border-ss-border flex items-center justify-center mx-auto mb-8">
            <QrCode size={40} className="text-ss-blue" strokeWidth={1.75} />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-ss-navy leading-snug mb-4">
            Scan to Reveal Your Reward
          </h1>
          <p className="text-ss-grey text-base leading-relaxed">
            Use your SS PLUS QR code to find out what you have won. Each scan reveals a surprise prize!
          </p>

          <p className="mt-8 text-ss-blue font-semibold text-base">
            Scan · Pay · Win
          </p>
        </div>
      </main>

      <MinimalFooter />
    </PageShell>
  )
}
