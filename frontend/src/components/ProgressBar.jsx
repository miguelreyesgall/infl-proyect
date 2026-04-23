const STEPS = [
  { key: 1, label: 'Registro' },
  { key: 2, label: 'Antecedentes' },
  { key: 3, label: 'Redes sociales' },
  { key: 4, label: 'Portafolio' },
  { key: 5, label: 'Entrevista' },
  { key: 6, label: 'Revisión' },
  { key: 7, label: 'Certificado' },
]

export default function ProgressBar({ current }) {
  const pct = Math.round(((current - 1) / (STEPS.length - 1)) * 100)
  return (
    <div className="border-b border-border bg-bg-elevated/60">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
        <div className="flex flex-1 items-center gap-2 overflow-x-auto">
          {STEPS.map((s, i) => {
            const state =
              current > s.key ? 'done' : current === s.key ? 'active' : 'pending'
            return (
              <div key={s.key} className="flex min-w-0 items-center gap-2">
                <div
                  className={[
                    'relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] transition-all',
                    state === 'done'
                      ? 'border-accent bg-accent text-bg'
                      : state === 'active'
                        ? 'border-accent bg-accent-dim text-accent shadow-glow'
                        : 'border-border bg-bg-card text-text-muted',
                  ].join(' ')}
                >
                  {state === 'done' ? (
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                      <path
                        d="M5 12l4 4L19 8"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                      />
                    </svg>
                  ) : (
                    String(s.key).padStart(2, '0')
                  )}
                  {state === 'active' && (
                    <span className="absolute inset-0 rounded-full ring-2 ring-accent/40 animate-ping" />
                  )}
                </div>
                <span
                  className={[
                    'hidden truncate text-xs md:inline',
                    state === 'pending' ? 'text-text-muted' : 'text-text',
                  ].join(' ')}
                >
                  {s.label}
                </span>
                {i < STEPS.length - 1 && (
                  <span
                    className={[
                      'mx-1 h-px w-6 md:w-10',
                      current > s.key ? 'bg-accent' : 'bg-border',
                    ].join(' ')}
                  />
                )}
              </div>
            )
          })}
        </div>
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <div className="h-1.5 w-40 overflow-hidden rounded-full bg-bg-card">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="font-mono text-xs text-text-dim">{pct}%</span>
        </div>
      </div>
    </div>
  )
}
