import { useState } from 'react'
import StepHeader from './StepHeader'
import { startCase } from '../api'

function Field({ label, value, mono }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">{label}</div>
      <div className={`mt-1 ${mono ? 'font-mono' : ''} text-sm text-text`}>{value}</div>
    </div>
  )
}

export default function StepRegistration({ caseData, onNext, onEvent }) {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async () => {
    setSending(true)
    await startCase()
    onEvent?.({ label: 'Caso creado por Talent House Colombia' })
    setTimeout(() => {
      setSent(true)
      setSending(false)
      setTimeout(onNext, 900)
    }, 1400)
  }

  const { influencer, agency, case_id } = caseData
  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <StepHeader
        number={1}
        title="Registro del influencer"
        subtitle="La agencia registra al influencer en el sistema. Todos los datos han sido cargados para la demo."
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-full border border-accent/40 bg-accent-dim px-4 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {agency.name}
          </span>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
          Registra a · {influencer.full_name}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-border bg-bg-card p-6">
          <h3 className="mb-5 font-display text-lg font-semibold">Datos del influencer</h3>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Nombre completo" value={influencer.full_name} />
            <Field label="Edad" value={`${influencer.age} años`} />
            <Field label="Ciudad" value={influencer.city} />
            <Field label="Documento" value={influencer.document} mono />
            <Field label="Email" value={influencer.email} mono />
            <Field label="Nicho principal" value={influencer.niche} />
          </div>
        </section>

        <section className="rounded-xl border border-border bg-bg-card p-6">
          <h3 className="mb-5 font-display text-lg font-semibold">Redes sociales declaradas</h3>
          <div className="space-y-3">
            {Object.entries(influencer.social_media).map(([platform, data]) => (
              <div
                key={platform}
                className="flex items-center justify-between rounded-lg border border-border bg-bg-elevated px-4 py-3"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    {platform}
                  </div>
                  <div className="mt-0.5 font-mono text-sm text-text">{data.handle}</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg font-semibold text-accent">
                    {(data.followers ?? data.subscribers).toLocaleString('es-CO')}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    {data.followers ? 'seguidores' : 'suscriptores'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-border bg-bg-card p-6 md:col-span-2">
          <h3 className="mb-5 font-display text-lg font-semibold">
            Portafolio declarado — marcas colaboradoras
          </h3>
          <div className="grid gap-3 md:grid-cols-3">
            {influencer.brands.map((b) => (
              <div key={b.name} className="rounded-lg border border-border bg-bg-elevated p-4">
                <div className="font-semibold text-text">{b.name}</div>
                <div className="mt-1 text-xs text-text-dim">{b.campaign}</div>
                <div className="mt-2 font-mono text-[11px] text-accent">{b.year}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4 rounded-xl border border-border bg-bg-card p-6 md:flex-row md:justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
            Caso generado
          </div>
          <div className="mt-1 font-mono text-lg text-text">#{case_id}</div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={sending || sent}
          className="flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {sending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-bg border-t-transparent" />
              Enviando a verificación...
            </>
          ) : sent ? (
            <>
              ✓ Caso enviado a los agentes
            </>
          ) : (
            <>
              Enviar a Verificación
              <svg viewBox="0 0 24 24" className="h-4 w-4">
                <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
