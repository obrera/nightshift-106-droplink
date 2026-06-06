import type { DropScore } from '../data-access/drop-pack'

export function DropUiScoreStrip({ score }: { score: DropScore }) {
  return (
    <section className="border-y border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 py-0 md:grid-cols-4">
        <Score label="Readiness" value={score.readiness} />
        <Score label="Rarity" value={score.rarity} />
        <Score label="Risk" tone={score.risk > 45 ? 'warn' : 'ok'} value={score.risk} />
        <Score label="Verdict" text value={score.verdict} />
      </div>
    </section>
  )
}

function Score({
  label,
  text,
  tone = 'ok',
  value,
}: {
  label: string
  text?: boolean
  tone?: 'ok' | 'warn'
  value: number | string
}) {
  return (
    <div className="bg-slate-900 px-4 py-4">
      <div className="text-xs text-slate-500 uppercase">{label}</div>
      <div
        className={
          tone === 'warn' ? 'text-2xl font-semibold text-amber-200' : 'text-2xl font-semibold text-emerald-200'
        }
      >
        {text ? value : `${value}/100`}
      </div>
    </div>
  )
}
