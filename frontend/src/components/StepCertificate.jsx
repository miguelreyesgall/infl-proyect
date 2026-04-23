import { useEffect, useState } from 'react'
import StepHeader from './StepHeader'
import { certificateUrl, fetchRejectionDiagnostic } from '../api'

function CertificateArt({ caseId, name, niche, score }) {
  const today = new Date()
  const next = new Date(today)
  next.setFullYear(today.getFullYear() + 1)
  const fmt = (d) =>
    d.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="animate-print overflow-hidden rounded-2xl border border-accent/40 bg-bg-card shadow-glow">
      <div className="bg-gradient-to-br from-bg-elevated via-bg-card to-bg p-10">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="font-display text-xl font-bold tracking-tight text-accent">
              ✓ INFLUENCER VERIFIED
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
              Certificado de verificación profesional · RealFluencers
            </div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
              Certificado N°
            </div>
            <div className="font-mono text-sm text-text">{caseId}</div>
          </div>
        </div>

        <div className="py-10 text-center">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-dim">
            Se certifica que
          </div>
          <div className="mt-4 font-display text-5xl font-bold uppercase tracking-wide text-text">
            {name}
          </div>
          <div className="mx-auto mt-4 max-w-xl text-sm text-text-dim">
            ha completado satisfactoriamente el proceso de verificación profesional de
            Influencer Verified — evaluación agéntica integral en antecedentes, redes sociales,
            portafolio y perfil psicológico.
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-xl border border-border bg-bg-elevated p-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
              Score global
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-5xl font-bold text-accent">{score}</span>
              <span className="font-mono text-text-dim">/100</span>
            </div>
            <div className="mt-2 inline-flex rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
              ✓ Verificado
            </div>
          </div>

          <div className="text-xs text-text-dim">
            <div>Nicho verificado: <span className="text-text">{niche}</span></div>
            <div className="mt-1">Emitido: <span className="text-text">{fmt(today)}</span></div>
            <div>Válido hasta: <span className="text-text">{fmt(next)}</span></div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-md bg-bg p-1.5">
              <div className="grid h-full w-full grid-cols-8 gap-[1px]">
                {Array.from({ length: 64 }).map((_, i) => {
                  const on = (i * 17 + 3) % 7 < 3
                  return (
                    <span
                      key={i}
                      className={on ? 'bg-text' : 'bg-transparent'}
                    />
                  )
                })}
              </div>
            </div>
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-accent/50 bg-accent-dim">
              <div className="absolute inset-1 rounded-full border-2 border-gold/50" />
              <svg viewBox="0 0 24 24" className="h-10 w-10 text-accent">
                <path
                  d="M5 12l4 4L19 8"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
          RealFluencers · Influencer Verified · Colombia
        </div>
      </div>
    </div>
  )
}

function DiagnosticSection({ data }) {
  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-bg-card p-6">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
          ✅ Fortalezas identificadas
        </div>
        <ul className="grid gap-2 md:grid-cols-2">
          {data.strengths.map((s) => (
            <li key={s} className="flex items-start gap-3 text-sm text-text">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_6px_#00D37F]" />
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-bg-card p-6">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-warning">
          ⚠ Áreas de atención
        </div>
        <ul className="space-y-2">
          {data.attention.map((a) => (
            <li key={a} className="flex items-start gap-3 text-sm text-text">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-border bg-bg-card p-6">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
          📊 Recomendaciones estratégicas de la IA para la agencia
        </div>
        <ul className="space-y-3">
          {data.recommendations.map((r, i) => (
            <li
              key={r}
              className="flex items-start gap-3 rounded-lg border border-border bg-bg-elevated p-4 text-sm leading-relaxed text-text"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-accent-dim font-mono text-[11px] font-bold text-accent">
                {i + 1}
              </span>
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function RejectionModal({ onClose, data }) {
  if (!data) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative max-w-2xl rounded-2xl border border-danger/40 bg-bg-card p-8">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-text-dim hover:text-text"
        >
          ✕
        </button>
        <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-danger">
          ⛔ Caso alternativo
        </div>
        <h3 className="font-display text-2xl font-bold">Influencer NO Verificado</h3>
        <p className="mt-1 text-sm text-text-dim">Informe de observaciones (ejemplo)</p>

        <div className="mt-5 rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-danger">
          Estado: {data.status}
        </div>

        <div className="mt-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
            Razones principales
          </div>
          <ul className="space-y-1.5 text-sm">
            {data.reasons.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
            Próximos pasos sugeridos
          </div>
          <ul className="space-y-1.5 text-sm">
            {data.next_steps.map((n) => (
              <li key={n} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-warning" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-lg border border-border bg-bg px-4 py-3 text-xs text-text-dim">
          Este diagnóstico es confidencial y no se publica.
        </div>
      </div>
    </div>
  )
}

export default function StepCertificate({ caseData, decisionData, onReset }) {
  const [showRejection, setShowRejection] = useState(false)
  const [rejectionData, setRejectionData] = useState(null)

  useEffect(() => {
    fetchRejectionDiagnostic().then(setRejectionData)
  }, [])

  const name = caseData.influencer.full_name
  const niche = caseData.influencer.niche
  const score = decisionData?.score ?? 89

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <StepHeader
        number={7}
        title="Certificado & Diagnóstico final"
        subtitle="Entregable final para la agencia y el influencer — firmado por IA, aprobado por humano"
      />

      <div className="space-y-6">
        <CertificateArt caseId={caseData.case_id} name={name} niche={niche} score={score} />

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-bg-card p-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
            Entregables disponibles
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-bg shadow-glow hover:-translate-y-0.5 transition"
            >
              ⬇ Descargar certificado PDF
            </a>
            <button
              onClick={() => setShowRejection(true)}
              className="flex items-center gap-2 rounded-lg border border-border bg-bg-elevated px-4 py-2 text-sm text-text hover:border-danger/40"
            >
              Ver diagnóstico de rechazo (caso alternativo)
            </button>
            <button
              onClick={onReset}
              className="rounded-lg border border-border bg-bg-elevated px-4 py-2 text-sm text-text-dim hover:text-text"
            >
              Reiniciar demo
            </button>
          </div>
        </div>

        {decisionData && (
          <DiagnosticSection
            data={{
              strengths: decisionData.strengths,
              attention: decisionData.attention,
              recommendations: decisionData.recommendations,
            }}
          />
        )}
      </div>

      {showRejection && (
        <RejectionModal data={rejectionData} onClose={() => setShowRejection(false)} />
      )}
    </div>
  )
}
