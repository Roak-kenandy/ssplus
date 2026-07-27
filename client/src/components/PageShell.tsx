import type { ReactNode } from 'react'

interface PageShellProps {
  children: ReactNode
  variant?: 'default' | 'scan'
}

export default function PageShell({ children, variant = 'default' }: PageShellProps) {
  const bg =
    variant === 'scan'
      ? 'bg-gradient-to-b from-ss-sky/60 via-white to-white'
      : 'bg-white'

  return (
    <div className={`min-h-screen flex flex-col ${bg}`}>
      <div className="h-1 gradient-hero w-full shrink-0" />
      <div className="flex flex-col min-h-[calc(100vh-4px)] flex-1">
        {children}
      </div>
    </div>
  )
}
