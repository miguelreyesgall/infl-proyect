export default function Navbar({ caseId }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-md bg-accent-dim">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-accent">
              <path
                d="M5 12l4 4L19 8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="absolute inset-0 rounded-md ring-1 ring-accent/30" />
          </div>
          <div>
            <div className="font-display text-lg font-bold tracking-tight">
              Influencer <span className="text-accent">Verified</span>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
              RealFluencers · Colombia
            </div>
          </div>
        </div>

        {caseId && (
          <div className="hidden items-center gap-2 rounded-md border border-border bg-bg-card px-3 py-2 md:flex">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#00D37F]" />
            <span className="font-mono text-xs text-text-dim">CASO</span>
            <span className="font-mono text-xs text-text">#{caseId}</span>
          </div>
        )}

        <div className="flex items-center gap-2 rounded-md border border-warning/40 bg-warning/10 px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-warning">
            Demo
          </span>
        </div>
      </div>
    </header>
  )
}
