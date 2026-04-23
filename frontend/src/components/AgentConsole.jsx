import { useEffect, useRef } from 'react'

export default function AgentConsole({ agent, text, active, done }) {
  const endRef = useRef(null)
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [text])

  return (
    <div className="sticky top-28 overflow-hidden rounded-xl border border-border bg-bg-terminal shadow-glow">
      <div className="flex items-center justify-between border-b border-border/80 bg-bg-card/60 px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-warning/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
          </div>
          <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
            agent_console.sh
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px]">
          {active && !done && (
            <>
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono uppercase tracking-[0.18em] text-accent">
                Trabajando
              </span>
            </>
          )}
          {done && (
            <span className="font-mono uppercase tracking-[0.18em] text-accent">
              ✓ Completado
            </span>
          )}
          {!active && !done && (
            <span className="font-mono uppercase tracking-[0.18em] text-text-muted">
              Inactivo
            </span>
          )}
        </div>
      </div>

      <div className="px-4 pt-3 pb-1 text-[11px] font-mono uppercase tracking-[0.18em] text-accent">
        🤖 {agent || 'Agente IA'}
      </div>

      <div className="h-[420px] overflow-y-auto px-4 pb-4 font-mono text-[12.5px] leading-relaxed text-accent/90">
        <pre className={`whitespace-pre-wrap ${active && !done ? 'cursor-blink' : ''}`}>
          {text}
        </pre>
        <div ref={endRef} />
      </div>

      <div className="border-t border-border/80 bg-bg-card/40 px-4 py-2.5">
        <p className="text-[10.5px] leading-snug text-text-dim">
          Todo el análisis de esta plataforma es ejecutado por agentes de inteligencia artificial
          especializados. Los humanos solo toman la decisión final.
        </p>
      </div>
    </div>
  )
}
