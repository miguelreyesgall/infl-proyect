import { useState } from 'react'
import StepHeader from './StepHeader'
import AgentConsole from './AgentConsole'
import useAgentStream from '../useAgentStream'
import { submitDecision } from '../api'

function ScoreRow({ row }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-bg-elevated px-4 py-3">
      <span
        className={[
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-md font-bold',
          row.status === 'ok'
            ? 'bg-accent-dim text-accent'
            : row.status === 'pending'
              ? 'bg-warning/10 text-warning'
              : 'bg-danger/10 text-danger',
        ].join(' ')}
      >
        {row.status === 'ok' ? '✓' : row.status === 'pending' ? '◐' : '✕'}
      </span>
      <div className="flex-1">
        <div className="text-sm font-semibold text-text">{row.label}</div>
        <div className="text-xs text-text-dim">{row.detail}</div>
      </div>
      <div className="text-right">
        {row.score !== null ? (
          <>
            <div className="font-display text-xl font-bold text-accent">{row.score}</div>
            <div className="font-mono text-[10px] text-text-dim">/100</div>
          </>
        ) : (
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-warning">
            Pendiente
          </div>
        )}
      </div>
    </div>
  )
}

export default function StepAdvisor({ onApprove, onReject, onEvent, caseId }) {
  const [submitting, setSubmitting] = useState(false)
  const [stamped, setStamped] = useState(false)
  const { text, active, done, result } = useAgentStream('/api/agents/report/stream', {
    onEvent: (d) => {
      if (d.type === 'result')
        onEvent?.({ label: 'Agente de Reporte consolidó informe ejecutivo' })
    },
  })

  const handleApprove = async () => {
    setSubmitting(true)
    const data = await submitDecision(caseId, 'approve')
    onEvent?.({ label: `Asesor humano aprobó — Certificado emitido` })
    setStamped(true)
    setTimeout(() => onApprove(data), 1600)
  }

  const handleReject = async () => {
    setSubmitting(true)
    await submitDecision(caseId, 'reject')
    onEvent?.({ label: `Asesor humano rechazó la verificación` })
    onReject()
  }

  const report = result?.report

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StepHeader
        number={6}
        title="Revisión del asesor final"
        subtitle="Informe consolidado — la IA ya hizo todo el trabajo. El asesor solo firma."
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/40 bg-accent-dim p-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Pre-verificado por IA — Pendiente aprobación humana
              </span>
            </div>
            <div className="font-mono text-[11px] text-text-dim">Caso #{caseId}</div>
          </div>

          {!report && <div className="shimmer h-48 rounded-xl" />}

          {report && (
            <>
              <div className="rounded-xl border border-border bg-bg-card p-6">
                <div className="mb-5 flex items-end justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                      Resumen ejecutivo · generado por IA
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-semibold">
                      Score global {report.global_score}/100
                    </h3>
                  </div>
                  <div className="h-24 w-24 rounded-full border-4 border-accent/20 bg-bg-elevated p-1">
                    <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-accent-dim">
                      <div className="font-display text-2xl font-bold text-accent">
                        {report.global_score}
                      </div>
                      <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-text-dim">
                        /100
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {report.breakdown.map((r) => (
                    <ScoreRow key={r.label} row={r} />
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-bg-card p-6">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                  Hallazgos clave
                </div>
                <ul className="space-y-2">
                  {report.key_findings.map((k) => (
                    <li key={k} className="flex items-start gap-3 text-sm text-text">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {k}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center justify-between rounded-lg border border-accent/40 bg-accent-dim px-4 py-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Recomendación de la IA
                  </span>
                  <span className="font-display text-lg font-bold text-accent">
                    {report.ai_recommendation}
                  </span>
                </div>
              </div>
            </>
          )}

          {done && !submitting && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleApprove}
                className="group flex flex-1 items-center justify-center gap-3 rounded-lg bg-accent px-6 py-4 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5"
              >
                <span>✓ APROBAR — Emitir certificado Verified</span>
              </button>
              <button
                onClick={handleReject}
                className="flex items-center justify-center gap-3 rounded-lg border border-danger/40 bg-danger/10 px-6 py-4 font-semibold text-danger transition hover:bg-danger/20"
              >
                ✕ Rechazar con observaciones
              </button>
            </div>
          )}

          {stamped && (
            <div className="relative flex flex-col items-center justify-center rounded-xl border border-accent/40 bg-bg-card py-16">
              <div className="animate-stamp inline-flex flex-col items-center gap-2 rounded-full border-4 border-accent bg-accent-dim px-8 py-6 font-display text-3xl font-bold text-accent">
                ✓ APROBADO
              </div>
              <p className="mt-6 font-mono text-sm text-text-dim">
                Emitiendo certificado oficial...
              </p>
            </div>
          )}
        </div>

        <AgentConsole agent="Agente de Reporte" text={text} active={active} done={done} />
      </div>
    </div>
  )
}
