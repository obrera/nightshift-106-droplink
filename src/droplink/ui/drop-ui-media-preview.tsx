import type { DropPack, DropScore } from '../data-access/drop-pack'

import { createDropImageUri } from '../data-access/create-drop-media'
import { createDropMetadata } from '../data-access/create-drop-metadata'

export function DropUiMediaPreview({ drop, score }: { drop: DropPack; score: DropScore }) {
  const imageUri = createDropImageUri(drop, score)
  const metadata = createDropMetadata(drop, score)

  return (
    <section className="space-y-4 rounded-md border border-white/10 bg-slate-950/80 p-4">
      <div>
        <h2 className="text-xl font-semibold text-white">Ticket Media</h2>
        <p className="text-sm text-slate-400">First-party SVG and metadata generated in the client.</p>
      </div>
      <img
        alt="Generated DropLink ticket SVG preview"
        className="aspect-video w-full rounded-md border border-white/10 object-cover"
        src={imageUri}
      />
      <pre className="max-h-64 overflow-auto rounded-md border border-white/10 bg-black/40 p-3 text-xs text-slate-300">
        {JSON.stringify(metadata, null, 2)}
      </pre>
    </section>
  )
}
