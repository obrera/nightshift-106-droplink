import { Copy, Link2 } from 'lucide-react'

import { Button } from '@/core/ui/button'

import type { DropPack } from '../data-access/drop-pack'

export function DropUiSharePreview({ drop }: { drop: DropPack }) {
  const claimPath = `/claim/${encodeURIComponent(drop.claimCode)}`
  const claimUrl = `https://droplink106.colmena.dev${claimPath}`

  return (
    <section className="min-w-0 space-y-4 rounded-md border border-white/10 bg-[#07100d] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-white">Claim Link</h2>
          <p className="text-sm text-slate-400">Preview the player-facing code before minting the ticket.</p>
        </div>
        <Link2 className="size-5 text-emerald-200" />
      </div>
      <div className="rounded-md border border-emerald-300/20 bg-emerald-300/10 p-3 font-mono text-sm break-all text-emerald-100">
        {claimUrl}
      </div>
      <Button onClick={() => navigator.clipboard.writeText(claimUrl)} type="button" variant="secondary">
        <Copy />
        Copy link
      </Button>
    </section>
  )
}
