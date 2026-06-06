import type { useWalletUiSigner } from '@wallet-ui/react'

import { getCreateV1Instruction } from '@obrera/mpl-core-kit-lib/generated'
import {
  appendTransactionMessageInstruction,
  compileTransactionMessage,
  createTransactionMessage,
  generateKeyPairSigner,
  getBase58Decoder,
  getBase64Decoder,
  getCompiledTransactionMessageEncoder,
  pipe,
  setTransactionMessageFeePayerSigner,
  setTransactionMessageLifetimeUsingBlockhash,
  signAndSendTransactionMessageWithSigners,
  type TransactionMessageBytesBase64,
} from '@solana/kit'

import type { SolanaClient } from '@/solana/data-access/solana-client'

import type { DropPack, DropScore } from './drop-pack'

import { createDropMetadataUri } from './create-drop-metadata'

export interface DropMintResult {
  assetAddress: string
  metadataUri: string
  signature: string
}

export async function executeDropLinkMint({
  client,
  drop,
  score,
  transactionSigner,
}: {
  client: SolanaClient
  drop: DropPack
  score: DropScore
  transactionSigner: ReturnType<typeof useWalletUiSigner>
}): Promise<DropMintResult> {
  const asset = await generateKeyPairSigner()
  const metadataUri = createDropMetadataUri(drop, score)
  const { value: latestBlockhash } = await client.rpc.getLatestBlockhash({ commitment: 'confirmed' }).send()
  const createAssetInstruction = getCreateV1Instruction({
    asset,
    authority: transactionSigner,
    name: `DL106 ${drop.title}`.slice(0, 48),
    owner: transactionSigner.address,
    payer: transactionSigner,
    updateAuthority: transactionSigner.address,
    uri: metadataUri,
  })
  const message = pipe(
    createTransactionMessage({ version: 0 }),
    (transactionMessage) => setTransactionMessageFeePayerSigner(transactionSigner, transactionMessage),
    (transactionMessage) => setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, transactionMessage),
    (transactionMessage) => appendTransactionMessageInstruction(createAssetInstruction, transactionMessage),
  )

  const encodedMessage = getCompiledTransactionMessageEncoder().encode(compileTransactionMessage(message))
  const [{ value: balance }, { value: fee }] = await Promise.all([
    client.rpc.getBalance(transactionSigner.address, { commitment: 'confirmed' }).send(),
    client.rpc
      .getFeeForMessage(getBase64Decoder().decode(encodedMessage) as TransactionMessageBytesBase64, {
        commitment: 'confirmed',
      })
      .send(),
  ])

  if (fee === null) {
    throw new Error('Unable to estimate the MPL Core mint fee. Try again with a fresh blockhash.')
  }
  if (balance < fee) {
    throw new Error('Not enough devnet SOL to pay the connected-wallet MPL Core create-asset fee.')
  }

  const signatureBytes = await signAndSendTransactionMessageWithSigners(message)
  const signature = getBase58Decoder().decode(signatureBytes)

  if (!signature) {
    throw new Error('Wallet submitted the create-asset transaction but did not return a signature.')
  }

  return {
    assetAddress: asset.address,
    metadataUri,
    signature,
  }
}
