import { CircleCheck, CircleX } from 'lucide-react'

import type { DropVerification } from '../data-access/verify-drop'

export function DropUiVerifier({ verification }: { verification: DropVerification }) {
  return (
    <section className="min-w-0 space-y-4 rounded-md border border-white/10 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-white">Verifier</h2>
          <p className="text-sm text-slate-400">Checks claim rules, metadata readiness, and share risk.</p>
        </div>
        {verification.passed ? (
          <CircleCheck className="size-6 text-emerald-300" />
        ) : (
          <CircleX className="size-6 text-amber-300" />
        )}
      </div>
      <ul className="space-y-2">
        {verification.details.map((detail) => (
          <li
            className="rounded-md border border-white/10 bg-slate-900/80 px-3 py-2 text-sm break-words text-slate-300"
            key={detail}
          >
            {detail}
          </li>
        ))}
      </ul>
    </section>
  )
}
