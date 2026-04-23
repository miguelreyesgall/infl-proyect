export default function StepHeader({ number, title, subtitle }) {
  return (
    <div className="mb-8">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
        Paso {String(number).padStart(2, '0')} / 07
      </div>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-text md:text-4xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm text-text-dim md:text-base">{subtitle}</p>
      )}
    </div>
  )
}
