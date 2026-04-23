import { useState } from 'react'
import StepHeader from './StepHeader'
import AgentConsole from './AgentConsole'
import useAgentStream from '../useAgentStream'

function Slot({ time, taken, selected }) {
  return (
    <div
      className={[
        'flex h-10 items-center justify-center rounded-md border font-mono text-xs',
        selected
          ? 'border-accent bg-accent text-bg shadow-glow animate-pulse'
          : taken
            ? 'border-border bg-bg-card/40 text-text-muted line-through'
            : 'border-accent/30 bg-accent-dim text-accent',
      ].join(' ')}
    >
      {time}
    </div>
  )
}

export default function StepScheduling({ onNext, onEvent }) {
  const [availability, setAvailability] = useState([])
  const { text, active, done, result } = useAgentStream('/api/agents/scheduling/stream', {
    onEvent: (d) => {
      if (d.type === 'availability') setAvailability(d.payload)
      if (d.type === 'result')
        onEvent?.({ label: 'Agente de Agendamiento confirmó cita' })
    },
  })

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StepHeader
        number={5}
        title="Entrevista psicológica"
        subtitle="Agente IA · Agendamiento inteligente basado en disponibilidad"
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          <div className="rounded-xl border border-border bg-bg-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold">Agenda disponible · Dr. Andrés Molina</h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-text-dim">
                Zona horaria COT (UTC-5)
              </span>
            </div>
            {availability.length === 0 ? (
              <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: 15 }).map((_, i) => (
                  <div key={i} className="shimmer h-10 rounded-md" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                {availability.map((day) => (
                  <div key={day.day} className="space-y-2">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                      {day.day}
                    </div>
                    {day.slots.map((s) => (
                      <Slot key={s.time} time={s.time} taken={s.taken} selected={s.selected} />
                    ))}
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-accent/30 bg-accent-dim" />
                <span className="text-text-dim">Disponible</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded border border-border bg-bg-card/40" />
                <span className="text-text-dim">Ocupado</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded bg-accent" />
                <span className="text-text-dim">Seleccionado por el agente</span>
              </div>
            </div>
          </div>

          {result?.appointment && (
            <div className="overflow-hidden rounded-xl border border-accent/40 bg-gradient-to-br from-accent-dim to-bg-card">
              <div className="border-b border-accent/30 bg-bg-card/50 px-6 py-3">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                  Entrevista agendada
                </div>
              </div>
              <div className="grid gap-5 p-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-text">
                    <span>📅</span>
                    <span className="font-semibold">{result.appointment.date}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-text">
                    <span>🕙</span>
                    <span>{result.appointment.time}</span>
                  </div>
                  <div className="mt-3 flex items-start gap-2 text-sm text-text-dim">
                    <span>👤</span>
                    <div>
                      <div className="text-text">{result.appointment.psychologist}</div>
                      <div className="text-xs">{result.appointment.psychologist_role}</div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-2 font-mono text-sm">
                    <span>🔗</span>
                    <span className="text-accent">{result.appointment.meet_link}</span>
                  </div>
                </div>
                <div>
                  <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    Temas que evaluará el psicólogo
                  </div>
                  <ul className="space-y-1.5 text-sm">
                    {result.appointment.preparation_topics.map((t) => (
                      <li key={t} className="flex items-start gap-2 text-text">
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="border-t border-accent/30 bg-bg/50 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                Invitaciones enviadas a: {result.appointment.invitees.join(' · ')}
              </div>
            </div>
          )}

          {done && (
            <div className="flex justify-end">
              <button
                onClick={onNext}
                className="flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5"
              >
                Continuar — Revisión del asesor final
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <AgentConsole agent="Agente de Agendamiento" text={text} active={active} done={done} />
      </div>
    </div>
  )
}
