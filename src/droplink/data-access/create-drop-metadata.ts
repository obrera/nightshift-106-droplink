import { textToBase64 } from '@/droplink/util/base64'

import type { DropPack, DropScore } from './drop-pack'

import { createDropImageUri } from './create-drop-media'

export function createDropMetadata(drop: DropPack, score: DropScore) {
  return {
    attributes: [
      { trait_type: 'Claim Code', value: drop.claimCode },
      { trait_type: 'Expiry', value: drop.expiry },
      { trait_type: 'Readiness', value: score.readiness },
      { trait_type: 'Rarity Score', value: score.rarity },
      { trait_type: 'Risk Score', value: score.risk },
      { trait_type: 'Rules', value: drop.rules.join(', ') },
      ...drop.items.map((item) => ({
        trait_type: `Item: ${item.name}`,
        value: `${item.rarity} / ${item.power}`,
      })),
    ],
    description: drop.memo,
    external_url: 'https://droplink106.colmena.dev',
    image: createDropImageUri(drop, score),
    name: `DropLink Ticket: ${drop.title}`,
    properties: {
      category: 'game-loot-drop',
      creator: drop.creatorTag,
      files: [{ type: 'image/svg+xml', uri: createDropImageUri(drop, score) }],
    },
    symbol: 'DL106',
  }
}

export function createDropMetadataUri(drop: DropPack, score: DropScore) {
  return `data:application/json;base64,${textToBase64(JSON.stringify(createDropMetadata(drop, score)))}`
}
