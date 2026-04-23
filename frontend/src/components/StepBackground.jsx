import { useEffect, useState } from 'react'
import StepHeader from './StepHeader'
import AgentConsole from './AgentConsole'
import Counter from './Counter'
import useAgentStream from '../useAgentStream'

function StatusBadge({ status, children }) {
  const cls = {
    ok: 'border-accent/40 bg-accent-dim text-accent',
    warn: 'border-warning/40 bg-warning/10 text-warning',
    err: 'border-danger/40 bg-danger/10 text-danger',
  }[status]
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] ${cls}`}>
      {children}
    </span>
  )
}

export default function StepBackground({ onNext, onEvent }) {
  const { text, active, done, result } = useAgentStream('/api/agents/background/stream', {
    onEvent: (d) => {
      if (d.type === 'result')
        onEvent?.({ label: 'Agente de Antecedentes completó análisis' })
    },
  })

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StepHeader
        number={2}
        title="Verificación de antecedentes"
        subtitle="Agente IA · Análisis de historial judicial y reputacional"
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl border border-border bg-bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Hallazgos</h3>
              {result && <StatusBadge status="ok">✓ {result.decision}</StatusBadge>}
            </div>
            {!result && !done ? (
              <div className="grid gap-3 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="shimmer h-20 rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {result?.badges.map((b) => (
                  <div
                    key={b.label}
                    className="flex items-start gap-3 rounded-lg border border-border bg-bg-elevated p-4"
                  >
                    <div
                      className={[
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-md',
                        b.status === 'ok'
                          ? 'bg-accent-dim text-accent'
                          : b.status === 'warn'
                            ? 'bg-warning/10 text-warning'
                            : 'bg-danger/10 text-danger',
                      ].join(' ')}
                    >
                      {b.status === 'ok' ? '✓' : b.status === 'warn' ? '!' : '✕'}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-text">{b.label}</div>
                      <div className="mt-0.5 text-xs text-text-dim">{b.detail}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {result && (
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-bg-card p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                  Score reputacional
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <Counter
                    value={result.score_reputacional}
                    className="font-display text-6xl font-bold text-accent"
                  />
                  <span className="font-display text-2xl text-text-dim">/100</span>
                </div>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-bg-terminal">
                  <div
                    className="h-full bg-gradient-to-r from-accent to-gold transition-all duration-1000"
                    style={{ width: `${result.score_reputacional}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-bg-card p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                  Menciones en medios · 36m
                </div>
                <div className="mt-4 space-y-3">
                  {[
                    { k: 'Positivas', v: result.historial_medios.menciones_positivas, c: 'bg-accent' },
                    { k: 'Neutras', v: result.historial_medios.menciones_neutras, c: 'bg-text-dim' },
                    { k: 'Negativas', v: result.historial_medios.menciones_negativas, c: 'bg-warning' },
                  ].map((m) => (
                    <div key={m.k}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span className="text-text-dim">{m.k}</span>
                        <span className="font-mono text-text">{m.v}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-bg-terminal">
                        <div
                          className={`h-full rounded-full ${m.c}`}
                          style={{ width: `${(m.v / 47) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {result && (
            <div className="rounded-xl border border-accent/30 bg-accent-dim p-6">
              <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <span>Nota del agente</span>
              </div>
              <p className="text-sm leading-relaxed text-text">{result.nota_agente}</p>
            </div>
          )}

          {done && (
            <div className="flex justify-end">
              <button
                onClick={onNext}
                className="flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5"
              >
                Continuar al análisis de redes sociales
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <AgentConsole agent="Agente de Antecedentes" text={text} active={active} done={done} />
      </div>
    </div>
  )
}
