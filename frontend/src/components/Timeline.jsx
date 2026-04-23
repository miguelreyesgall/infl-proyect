export default function Timeline({ events }) {
  if (!events?.length) return null
  return (
    <aside className="rounded-xl border border-border bg-bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
          Línea de tiempo
        </h4>
      </div>
      <ol className="space-y-3">
        {events.map((e, i) => (
          <li key={i} className="flex gap-3">
            <div className="mt-1 flex flex-col items-center">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {i < events.length - 1 && (
                <span className="mt-1 h-8 w-px bg-border" />
              )}
            </div>
            <div className="flex-1 text-xs">
              <div className="font-mono text-[10.5px] text-text-dim">{e.time}</div>
              <div className="mt-0.5 text-text">{e.label}</div>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  )
}
