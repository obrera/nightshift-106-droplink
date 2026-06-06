import { type DropPack, type DropScore, rarityWeights } from './drop-pack'

const expiryRisk = {
  '24h': 14,
  '7d': 8,
  season: 3,
}

export function scoreDropPack(drop: DropPack): DropScore {
  const itemPower = drop.items.reduce((sum, item) => sum + item.power * rarityWeights[item.rarity], 0)
  const rarity = Math.min(100, Math.round(itemPower / 8))
  const readiness = Math.min(
    100,
    26 + drop.items.length * 13 + drop.rules.length * 11 + (drop.title.trim() ? 12 : 0) + (drop.memo.trim() ? 10 : 0),
  )
  const missingGuardrails = 3 - drop.rules.length
  const risk = Math.max(4, Math.min(100, expiryRisk[drop.expiry] + Math.max(0, missingGuardrails) * 18 + rarity / 5))

  return {
    rarity,
    readiness,
    risk: Math.round(risk),
    verdict: readiness > 82 && risk < 36 ? 'Ready to mint' : readiness > 65 ? 'Needs review' : 'Incomplete',
  }
}
