import Logo from './Logo'

interface HeaderProps {
  minimal?: boolean
}

export default function Header({ minimal = false }: HeaderProps) {
  return (
    <header className="bg-white border-b-2 border-ss-border shrink-0">
      <div
        className={`max-w-lg mx-auto px-5 h-[4.5rem] flex items-center ${
          minimal ? 'justify-center' : 'justify-center'
        }`}
      >
        <Logo size={minimal ? 'md' : 'md'} linkToHome={!minimal} />
      </div>
    </header>
  )
}
