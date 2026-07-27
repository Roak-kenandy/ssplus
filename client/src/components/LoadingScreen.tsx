import Logo from './Logo'

export default function LoadingScreen() {
  return (
    <div className="min-h-[55vh] flex flex-col items-center justify-center gap-8 px-6">
      <Logo size="lg" linkToHome={false} />

      <div className="w-full max-w-xs space-y-4">
        <div className="h-2 bg-ss-sky rounded-full overflow-hidden border border-ss-border">
          <div className="h-full w-2/3 bg-gradient-to-r from-ss-blue-dark to-ss-blue rounded-full loading-bar" />
        </div>
        <div className="text-center space-y-2">
          <p className="text-ss-navy text-xl font-bold">
            Opening your reward...
          </p>
          <p className="text-ss-grey text-base">
            Please wait a moment
          </p>
        </div>
      </div>
    </div>
  )
}
