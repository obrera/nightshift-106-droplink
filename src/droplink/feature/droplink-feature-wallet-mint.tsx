import { type UiWalletAccount, useWalletUi } from '@wallet-ui/react'
import { useState } from 'react'

import { useSolanaClient } from '@/solana/data-access/use-solana-client'

import type { DropPack, DropScore } from '../data-access/drop-pack'
import type { DropMintResult } from '../data-access/execute-droplink-mint'

import { useDropLinkMint } from '../data-access/use-droplink-mint'
import { DropUiMintPanel } from '../ui/drop-ui-mint-panel'

export function DropLinkFeatureWalletMint({ drop, score }: { drop: DropPack; score: DropScore }) {
  const { account } = useWalletUi()
  const client = useSolanaClient()
  const [result, setResult] = useState<DropMintResult>()

  if (!account) {
    return <DropUiMintPanel isMinting={false} mint={() => undefined} />
  }

  return (
    <ConnectedMintPanel
      account={account}
      client={client}
      drop={drop}
      result={result}
      score={score}
      setResult={setResult}
    />
  )
}

function ConnectedMintPanel({
  account,
  client,
  drop,
  result,
  score,
  setResult,
}: {
  account: UiWalletAccount
  client: ReturnType<typeof useSolanaClient>
  drop: DropPack
  result?: DropMintResult
  score: DropScore
  setResult: (result: DropMintResult) => void
}) {
  const { error, isMinting, mintDropTicket } = useDropLinkMint({ account, client })

  return (
    <DropUiMintPanel
      accountAddress={account.address}
      errorMessage={error instanceof Error ? error.message : undefined}
      isMinting={isMinting}
      mint={() => {
        void mintDropTicket({ drop, score }).then(setResult)
      }}
      result={result}
    />
  )
}
