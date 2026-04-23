import { useState } from 'react'
import StepHeader from './StepHeader'
import AgentConsole from './AgentConsole'
import Counter from './Counter'
import useAgentStream from '../useAgentStream'

function EmailCard({ email }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-xl border border-border bg-bg-card">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-4 text-left"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-md bg-accent-dim text-accent">✉</div>
          <div>
            <div className="text-sm font-semibold text-text">Para: {email.brand}</div>
            <div className="font-mono text-[11px] text-text-dim">{email.to}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-accent/40 bg-accent-dim px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
            ✉ Enviado
          </span>
          <svg
            viewBox="0 0 24 24"
            className={`h-4 w-4 text-text-dim transition ${open ? 'rotate-180' : ''}`}
          >
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>
      </button>
      {open && (
        <div className="border-t border-border bg-bg-terminal px-5 py-4">
          <div className="mb-3 flex gap-2 text-xs">
            <span className="font-mono text-text-dim">Asunto:</span>
            <span className="text-text">{email.subject}</span>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-text-dim">
            {email.body}
          </pre>
        </div>
      )}
    </div>
  )
}

function ResponseCard({ r }) {
  const map = {
    ok: { c: 'border-accent/40 bg-accent-dim text-accent', icon: '✓' },
    warn: { c: 'border-warning/40 bg-warning/10 text-warning', icon: '!' },
    err: { c: 'border-danger/40 bg-danger/10 text-danger', icon: '✕' },
  }
  const s = map[r.status]
  return (
    <div className="rounded-xl border border-border bg-bg-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="font-semibold text-text">{r.brand}</div>
        <span className={`flex h-8 w-8 items-center justify-center rounded-md font-bold ${s.c}`}>
          {s.icon}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-text-dim">"{r.quote}"</p>
      {r.recommends && (
        <div className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          <span>✓ Recomienda trabajar nuevamente</span>
        </div>
      )}
    </div>
  )
}

export default function StepPortfolio({ onNext, onEvent }) {
  const [emails, setEmails] = useState([])
  const { text, active, done, result } = useAgentStream('/api/agents/portfolio/stream', {
    onEvent: (d) => {
      if (d.type === 'emails_sent') setEmails(d.payload)
      if (d.type === 'result')
        onEvent?.({ label: 'Agente de Portafolio consolidó referencias' })
    },
  })

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StepHeader
        number={4}
        title="Portafolio & Referencias"
        subtitle="Agente IA · Verificación de experiencia y contacto automatizado a marcas"
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Correos generados y enviados</h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
                {emails.length}/3 marcas
              </span>
            </div>
            <div className="space-y-3">
              {emails.length === 0
                ? [1, 2, 3].map((i) => <div key={i} className="shimmer h-20 rounded-xl" />)
                : emails.map((e) => <EmailCard key={e.brand} email={e} />)}
            </div>
          </div>

          {result && (
            <>
              <div>
                <h3 className="mb-3 font-display text-lg font-semibold">Respuestas recibidas</h3>
                <div className="grid gap-3 md:grid-cols-3">
                  {result.responses.map((r) => (
                    <ResponseCard key={r.brand} r={r} />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-accent/30 bg-accent-dim p-6">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Score de portafolio
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <Counter
                      value={result.score}
                      className="font-display text-4xl font-bold text-accent"
                    />
                    <span className="font-mono text-text-dim">/100</span>
                  </div>
                </div>
                <div className="max-w-lg text-sm text-text">
                  {result.nota_agente}
                </div>
                <span className="rounded-full border border-accent/40 bg-bg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  ✓ {result.decision}
                </span>
              </div>
            </>
          )}

          {done && (
            <div className="flex justify-end">
              <button
                onClick={onNext}
                className="flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5"
              >
                Continuar — Agendar entrevista psicológica
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <AgentConsole agent="Agente de Portafolio" text={text} active={active} done={done} />
      </div>
    </div>
  )
}
