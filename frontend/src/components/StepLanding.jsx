import Particles from './Particles'

export default function StepLanding({ onStart }) {
  return (
    <div className="relative min-h-[calc(100vh-73px)] overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <Particles count={36} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-16 text-center md:pt-32">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-dim px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            Sistema agéntico · Powered by AI
          </span>
        </div>

        <div className="mb-6 flex items-center justify-center gap-3">
          <div className="relative flex h-16 w-16 items-center justify-center rounded-xl bg-accent-dim">
            <svg viewBox="0 0 24 24" className="h-9 w-9 text-accent">
              <path
                d="M5 12l4 4L19 8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span className="absolute inset-0 rounded-xl ring-1 ring-accent/40 animate-pulse" />
          </div>
        </div>

        <h1 className="font-display text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Influencer <span className="text-accent">Verified</span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-dim md:text-lg">
          El primer sistema integral de verificación profesional de influencers en Latinoamérica.
          Agentes de IA ejecutan antecedentes, auditoría de redes, referencias de marcas y
          agendamiento — un asesor humano solo firma.
        </p>

        <button
          onClick={onStart}
          className="group mt-12 flex items-center gap-3 rounded-lg bg-accent px-8 py-4 font-semibold text-bg shadow-glow transition hover:shadow-[0_0_60px_rgba(0,211,127,0.5)] hover:-translate-y-0.5"
        >
          <span>Iniciar Demo — Caso Camila Serrano</span>
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-x-1">
            <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </button>

        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-text-muted">
          Demo preparado por Appdor para RealFluencers
        </p>

        <div className="mt-20 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
          {[
            { k: '5', l: 'Agentes IA' },
            { k: '7', l: 'Pasos de verificación' },
            { k: '3', l: 'Plataformas auditadas' },
            { k: '100%', l: 'Automatizado' },
          ].map((s) => (
            <div key={s.l} className="rounded-lg border border-border bg-bg-card/60 px-5 py-4 text-left backdrop-blur">
              <div className="font-display text-2xl font-bold text-accent">{s.k}</div>
              <div className="mt-1 text-xs text-text-dim">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
