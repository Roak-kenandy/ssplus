import { Link } from 'react-router-dom'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  linkToHome?: boolean
  className?: string
}

const heights = {
  sm: 'h-9',
  md: 'h-12',
  lg: 'h-[4.5rem]',
}

export default function Logo({ size = 'md', linkToHome = true, className = '' }: LogoProps) {
  const img = (
    <img
      src="/ss-plus-logo.svg"
      alt="SS PLUS"
      className={`${heights[size]} w-auto max-w-[min(100%,14rem)] object-contain ${className}`}
    />
  )

  if (linkToHome) {
    return (
      <Link to="/" className="inline-flex items-center hover:opacity-90 transition-opacity">
        {img}
      </Link>
    )
  }

  return img
}
