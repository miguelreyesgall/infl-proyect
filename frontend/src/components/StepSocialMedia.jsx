import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import StepHeader from './StepHeader'
import AgentConsole from './AgentConsole'
import Counter from './Counter'
import useAgentStream from '../useAgentStream'

const tooltipStyle = {
  backgroundColor: '#0F1519',
  border: '1px solid #1E2A30',
  borderRadius: 8,
  fontFamily: 'IBM Plex Mono',
  fontSize: 12,
  color: '#E8EDF0',
}

function Metric({ label, value, benchmark, status = 'ok', big }) {
  return (
    <div className="rounded-lg border border-border bg-bg-elevated p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">{label}</div>
      <div
        className={`mt-2 font-display font-bold ${big ? 'text-4xl' : 'text-2xl'} ${
          status === 'ok' ? 'text-accent' : status === 'warn' ? 'text-warning' : 'text-text'
        }`}
      >
        {value}
      </div>
      {benchmark && <div className="mt-1 text-xs text-text-dim">{benchmark}</div>}
    </div>
  )
}

function PlatformTab({ active, onClick, icon, label, score }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-1 items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition ${
        active
          ? 'border-accent bg-accent-dim'
          : 'border-border bg-bg-card hover:border-border-strong'
      }`}
    >
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
          {icon} {label}
        </div>
        <div className={`mt-0.5 text-sm font-semibold ${active ? 'text-accent' : 'text-text'}`}>
          Score {score}/100
        </div>
      </div>
      {active && <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_#00D37F]" />}
    </button>
  )
}

export default function StepSocialMedia({ onNext, onEvent }) {
  const { text, active, done, result } = useAgentStream('/api/agents/social/stream', {
    onEvent: (d) => {
      if (d.type === 'result')
        onEvent?.({ label: 'Agente de Redes Sociales completó auditoría' })
    },
  })

  const ig = result?.platforms.instagram
  const tt = result?.platforms.tiktok
  const yt = result?.platforms.youtube
  const GENDER_COLORS = ['#00D37F', '#D4A017']
  const COMMENT_COLORS = ['#00D37F', '#F0A500', '#E5484D']

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <StepHeader
        number={3}
        title="Análisis de redes sociales"
        subtitle="Agente IA · Auditoría completa de presencia digital — Instagram, TikTok, YouTube"
      />

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-5">
          {result && (
            <>
              <div className="grid gap-3 md:grid-cols-3">
                <PlatformTab active icon="📸" label="Instagram" score={ig.authenticity_score} />
                <PlatformTab icon="🎵" label="TikTok" score={tt.authenticity_score} />
                <PlatformTab icon="▶" label="YouTube" score={yt.authenticity_score} />
              </div>

              <div className="rounded-xl border border-border bg-bg-card p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold">Instagram · {ig.handle}</h3>
                  <span className="rounded-full border border-accent/40 bg-accent-dim px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    Audiencia verificada
                  </span>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <Metric
                    label="Engagement rate"
                    value={<><Counter value={ig.engagement_rate} decimals={1} suffix="%" /></>}
                    benchmark={`vs ${ig.benchmark_engagement}% promedio del nicho`}
                    big
                  />
                  <Metric label="Seguidores" value={<Counter value={ig.followers} />} />
                  <Metric label="Crecimiento 90d" value={<><span>+</span><Counter value={ig.growth_90d} /></>} benchmark="Orgánico, sin picos" />
                  <Metric label="Likes promedio" value={<Counter value={ig.avg_likes} />} />
                  <Metric label="Comentarios promedio" value={<Counter value={ig.avg_comments} />} />
                  <Metric
                    label="Comentarios auténticos"
                    value={<><Counter value={ig.authentic_comments_pct} suffix="%" /></>}
                    benchmark="Rango excelente (>75%)"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    Audiencia por género
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie
                        data={result.audience_gender}
                        innerRadius={45}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {result.audience_gender.map((_, i) => (
                          <Cell key={i} fill={GENDER_COLORS[i]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-5 text-xs">
                    {result.audience_gender.map((g, i) => (
                      <div key={g.label} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full" style={{ background: GENDER_COLORS[i] }} />
                        <span className="text-text-dim">{g.label}</span>
                        <span className="font-mono text-text">{g.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    Distribución de comentarios
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={result.comments_breakdown}>
                      <CartesianGrid stroke="#1E2A30" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="label" stroke="#7A8B94" fontSize={11} />
                      <YAxis stroke="#7A8B94" fontSize={11} />
                      <Tooltip contentStyle={tooltipStyle} cursor={{ fill: '#1E2A3050' }} />
                      <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                        {result.comments_breakdown.map((_, i) => (
                          <Cell key={i} fill={COMMENT_COLORS[i]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    Crecimiento últimos 6 meses
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={result.growth_series}>
                      <CartesianGrid stroke="#1E2A30" strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="month" stroke="#7A8B94" fontSize={10} />
                      <YAxis stroke="#7A8B94" fontSize={10} tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                      <Tooltip contentStyle={tooltipStyle} formatter={(v) => v.toLocaleString('es-CO')} />
                      <Line
                        type="monotone"
                        dataKey="followers"
                        stroke="#00D37F"
                        strokeWidth={2.5}
                        dot={{ r: 4, fill: '#00D37F' }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">
                    Radar consolidado
                  </div>
                  <ResponsiveContainer width="100%" height={180}>
                    <RadarChart data={result.radar}>
                      <PolarGrid stroke="#1E2A30" />
                      <PolarAngleAxis dataKey="axis" stroke="#7A8B94" fontSize={10} />
                      <Radar dataKey="value" stroke="#00D37F" fill="#00D37F" fillOpacity={0.35} />
                      <Tooltip contentStyle={tooltipStyle} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">TikTok · {tt.handle}</div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <Metric label="Seguidores" value={<Counter value={tt.followers} />} />
                    <Metric label="Views promedio" value={<Counter value={tt.avg_views} />} />
                    <Metric label="Completion" value={<><Counter value={tt.completion_rate} suffix="%" /></>} />
                    <Metric label="Shares" value={<Counter value={tt.avg_shares} />} />
                  </div>
                </div>
                <div className="rounded-xl border border-border bg-bg-card p-5">
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-text-dim">YouTube · {yt.handle}</div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <Metric label="Suscriptores" value={<Counter value={yt.subscribers} />} />
                    <Metric label="Views promedio" value={<Counter value={yt.avg_views} />} />
                    <Metric label="Retención" value={<><Counter value={yt.retention_pct} suffix="%" /></>} />
                    <Metric label="Comentarios" value={<Counter value={yt.avg_comments} />} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-accent/30 bg-accent-dim p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    Diagnóstico consolidado del agente
                  </span>
                  <div className="flex items-baseline gap-1">
                    <Counter value={result.consolidated_score} className="font-display text-3xl font-bold text-accent" />
                    <span className="font-mono text-sm text-text-dim">/100</span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-text">{result.diagnostico}</p>
              </div>
            </>
          )}

          {!result && (
            <div className="space-y-3">
              <div className="shimmer h-32 rounded-xl" />
              <div className="shimmer h-48 rounded-xl" />
              <div className="shimmer h-48 rounded-xl" />
            </div>
          )}

          {done && (
            <div className="flex justify-end">
              <button
                onClick={onNext}
                className="flex items-center gap-3 rounded-lg bg-accent px-6 py-3 font-semibold text-bg shadow-glow transition hover:-translate-y-0.5"
              >
                Continuar al análisis de portafolio
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <AgentConsole agent="Agente de Redes Sociales" text={text} active={active} done={done} />
      </div>
    </div>
  )
}
