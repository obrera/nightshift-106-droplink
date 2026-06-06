import type { ExplorerPath } from '@wallet-ui/react'

import { Loader2, Ticket } from 'lucide-react'

import { Button } from '@/core/ui/button'
import { SolanaUiExplorerLink } from '@/solana/ui/solana-ui-explorer-link'
import { SolanaUiWalletDialog } from '@/solana/ui/solana-ui-wallet-dialog'

import type { DropMintResult } from '../data-access/execute-droplink-mint'

export function DropUiMintPanel({
  accountAddress,
  errorMessage,
  isMinting,
  mint,
  result,
}: {
  accountAddress?: string
  errorMessage?: string
  isMinting: boolean
  mint: () => void
  result?: DropMintResult
}) {
  return (
    <section className="min-w-0 space-y-4 rounded-md border border-emerald-300/20 bg-emerald-950/30 p-4">
      <div>
        <h2 className="text-xl font-semibold text-white">Wallet Mint</h2>
        <p className="text-sm text-slate-300">The connected wallet is payer, authority, owner, and update authority.</p>
      </div>
      {accountAddress ? (
        <div className="rounded-md border border-white/10 bg-black/30 p-3 font-mono text-xs break-all text-slate-300">
          {accountAddress}
        </div>
      ) : (
        <SolanaUiWalletDialog />
      )}
      <Button disabled={!accountAddress || isMinting} onClick={mint} size="lg" type="button">
        {isMinting ? <Loader2 className="animate-spin" /> : <Ticket />}
        Mint MPL Core ticket
      </Button>
      {errorMessage ? <p className="text-sm text-amber-200">{errorMessage}</p> : null}
      {result ? (
        <div className="min-w-0 space-y-2 rounded-md border border-white/10 bg-black/30 p-3 text-sm text-slate-300">
          <div className="font-mono break-all">Asset: {result.assetAddress}</div>
          <SolanaUiExplorerLink label="View signature" path={`tx/${result.signature}` as ExplorerPath} />
        </div>
      ) : null}
    </section>
  )
}
