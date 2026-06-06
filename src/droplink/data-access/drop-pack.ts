export type DropExpiry = '24h' | '7d' | 'season'
export interface DropItem {
  id: string
  name: string
  power: number
  rarity: DropRarity
}
export interface DropPack {
  claimCode: string
  creatorTag: string
  expiry: DropExpiry
  items: DropItem[]
  memo: string
  rules: DropRule[]
  title: string
}

export type DropRarity = 'common' | 'epic' | 'legendary' | 'rare'

export type DropRule = 'creator-approval' | 'single-claim' | 'wallet-bound'

export interface DropScore {
  rarity: number
  readiness: number
  risk: number
  verdict: string
}

export const defaultDropPack: DropPack = {
  claimCode: 'DL-106-EMBER-VAULT',
  creatorTag: 'nightshift-forge',
  expiry: '7d',
  items: [
    { id: 'blade', name: 'Ion Glass Blade', power: 72, rarity: 'epic' },
    { id: 'charm', name: 'Grav Charm', power: 44, rarity: 'rare' },
    { id: 'skin', name: 'Dustwake Runner Skin', power: 34, rarity: 'common' },
  ],
  memo: 'Claimable squad loot ticket minted by DropLink build 106.',
  rules: ['wallet-bound', 'single-claim'],
  title: 'Ember Vault Drop',
}

export const rarityWeights: Record<DropRarity, number> = {
  common: 1,
  epic: 5,
  legendary: 8,
  rare: 3,
}
