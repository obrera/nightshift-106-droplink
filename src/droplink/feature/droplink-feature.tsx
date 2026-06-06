import { useMemo, useState } from 'react'

import { defaultDropPack, type DropPack } from '../data-access/drop-pack'
import { scoreDropPack } from '../data-access/score-drop-pack'
import { verifyDrop } from '../data-access/verify-drop'
import { DropUiComposer } from '../ui/drop-ui-composer'
import { DropUiMasthead } from '../ui/drop-ui-masthead'
import { DropUiMediaPreview } from '../ui/drop-ui-media-preview'
import { DropUiScoreStrip } from '../ui/drop-ui-score-strip'
import { DropUiSharePreview } from '../ui/drop-ui-share-preview'
import { DropUiVerifier } from '../ui/drop-ui-verifier'
import { DropLinkFeatureWalletMint } from './droplink-feature-wallet-mint'

export function Component() {
  const [drop, setDrop] = useState<DropPack>(defaultDropPack)
  const score = useMemo(() => scoreDropPack(drop), [drop])
  const verification = useMemo(() => verifyDrop(drop, score), [drop, score])

  return (
    <div className="min-h-full bg-slate-950 text-slate-100">
      <DropUiMasthead />
      <DropUiScoreStrip score={score} />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 px-4 py-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
        <div className="min-w-0 space-y-4">
          <DropUiComposer drop={drop} updateDrop={setDrop} />
          <DropUiSharePreview drop={drop} />
        </div>
        <div className="min-w-0 space-y-4">
          <DropUiMediaPreview drop={drop} score={score} />
          <DropUiVerifier verification={verification} />
          <DropLinkFeatureWalletMint drop={drop} score={score} />
        </div>
      </div>
    </div>
  )
}
