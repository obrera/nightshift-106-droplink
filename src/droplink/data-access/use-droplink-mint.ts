import { useMutation } from '@tanstack/react-query'
import { type UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'

import type { SolanaClient } from '@/solana/data-access/solana-client'

import type { DropPack, DropScore } from './drop-pack'

import { executeDropLinkMint } from './execute-droplink-mint'

export function useDropLinkMint({ account, client }: { account: UiWalletAccount; client: SolanaClient }) {
  const transactionSigner = useWalletUiSigner({ account })
  const { error, isPending, mutateAsync } = useMutation({
    mutationFn: ({ drop, score }: { drop: DropPack; score: DropScore }) =>
      executeDropLinkMint({ client, drop, score, transactionSigner }),
  })

  return {
    error,
    isMinting: isPending,
    mintDropTicket: mutateAsync,
  }
}
