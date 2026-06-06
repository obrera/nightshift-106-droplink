import type { DropPack, DropScore } from './drop-pack'

export interface DropVerification {
  details: string[]
  passed: boolean
}

export function verifyDrop(drop: DropPack, score: DropScore): DropVerification {
  const details = [
    drop.items.length >= 3 ? 'At least three loot entries are present.' : 'Add at least three loot entries.',
    drop.rules.includes('wallet-bound')
      ? 'Claim is bound to the connected minter wallet.'
      : 'Wallet-bound rule missing.',
    drop.rules.includes('single-claim') ? 'Single-claim rule is enabled.' : 'Single-claim rule missing.',
    score.readiness >= 75 ? 'Readiness score clears launch threshold.' : 'Readiness score is below launch threshold.',
    score.risk <= 45 ? 'Risk score is acceptable for a share link.' : 'Risk score is elevated.',
  ]

  return {
    details,
    passed: details.every(
      (detail) => !detail.includes('missing') && !detail.includes('below') && !detail.includes('elevated'),
    ),
  }
}
