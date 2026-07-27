import { QRCodeSVG } from 'qrcode.react'

/** Official logo badge aspect ratio (white pad + company logo) */
const BADGE_ASPECT = 400 / 96

interface QRCodeDisplayProps {
  value: string
  size?: number
  showLabel?: boolean
}

export default function QRCodeDisplay({
  value,
  size = 260,
  showLabel = false,
}: QRCodeDisplayProps) {
  const badgeWidth = Math.round(size * 0.38)
  const badgeHeight = Math.round(badgeWidth / BADGE_ASPECT)

  return (
    <div className="flex flex-col items-center">
      <div className="qr-frame p-5 bg-white rounded-2xl shadow-sm border border-ss-border">
        <QRCodeSVG
          value={value}
          size={size}
          level="H"
          marginSize={2}
          fgColor="#003b5c"
          bgColor="#ffffff"
          imageSettings={{
            src: '/ss-plus-qr-badge.svg',
            height: badgeHeight,
            width: badgeWidth,
            excavate: true,
          }}
        />
      </div>
      {showLabel && (
        <p className="mt-3 text-xs font-bold text-ss-navy tracking-widest uppercase">
          Scan Me
        </p>
      )}
    </div>
  )
}
