import { useEffect, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import PageShell from '../components/PageShell'
import Header from '../components/Header'
import MinimalFooter from '../components/MinimalFooter'
import PrizeCard from '../components/PrizeCard'
import AlreadyRedeemed from '../components/AlreadyRedeemed'
import LoadingScreen from '../components/LoadingScreen'
import { getPrizeByScanToken } from '../data/prizes'
import { scanPrize, claimPrize, type RedemptionRecord } from '../lib/redemption'
import { ApiClientError } from '../lib/api'

type PageState = 'loading' | 'active' | 'already-redeemed' | 'error'

function fireRevealConfetti() {
  setTimeout(() => {
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.45 },
      colors: ['#00A3E0', '#003B5C', '#F5C542', '#FFFFFF'],
    })
  }, 500)
}

export default function PrizePage() {
  const { scanToken } = useParams<{ scanToken: string }>()
  const prize = scanToken ? getPrizeByScanToken(scanToken) : undefined

  const [pageState, setPageState] = useState<PageState>('loading')
  const [record, setRecord] = useState<RedemptionRecord | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    if (!scanToken || !prize) return

    let cancelled = false

    async function init() {
      await new Promise((r) => setTimeout(r, 1400))
      if (cancelled) return

      try {
        const result = await scanPrize(prize!.id)

        if (cancelled) return

        if (result.record) {
          setRecord(result.record)

          if (result.status === 'active') {
            setPageState('active')
            fireRevealConfetti()
          } else {
            setPageState('already-redeemed')
          }
        }
      } catch (err) {
        if (cancelled) return
        const message =
          err instanceof ApiClientError
            ? err.message
            : 'Unable to connect. Please check your internet and try again.'
        setErrorMsg(message)
        setPageState('error')
      }
    }

    init()
    return () => {
      cancelled = true
    }
  }, [scanToken, prize])

  if (!prize) {
    return <Navigate to="/" replace />
  }

  const handleClaim = async () => {
    try {
      const claimed = await claimPrize(prize.id)
      if (claimed) setRecord(claimed)
    } catch {
      setErrorMsg('Failed to claim prize. Please try again.')
      setPageState('error')
    }
  }

  return (
    <PageShell variant="scan">
      <Header minimal />

      <main className="flex-1 flex items-center py-6 sm:py-10">
        <div className="w-full max-w-lg mx-auto px-5">
          {pageState === 'loading' && <LoadingScreen />}

          {pageState === 'active' && record && (
            <PrizeCard prize={prize} record={record} onClaim={handleClaim} />
          )}

          {pageState === 'already-redeemed' && record && (
            <AlreadyRedeemed
              prize={prize}
              redeemedAt={record.redeemedAt}
              couponCode={record.couponCode}
            />
          )}

          {pageState === 'error' && (
            <div className="reward-card rounded-3xl p-8 text-center shadow-lg">
              <p className="text-ss-navy font-bold text-lg mb-2">Something went wrong</p>
              <p className="text-ss-grey text-base mb-6">{errorMsg}</p>
              <button
                onClick={() => window.location.reload()}
                className="btn-primary px-8"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </main>

      <MinimalFooter />
    </PageShell>
  )
}
