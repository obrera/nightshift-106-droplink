import { textToBase64 } from '@/droplink/util/base64'

import type { DropPack, DropScore } from './drop-pack'

export function createDropImageUri(drop: DropPack, score: DropScore) {
  return `data:image/svg+xml;base64,${textToBase64(createDropSvg(drop, score))}`
}

export function createDropSvg(drop: DropPack, score: DropScore) {
  const topItem = [...drop.items].sort((left, right) => right.power - left.power)[0]
  const itemName = topItem?.name ?? 'Empty Pack'
  const itemRarity = topItem?.rarity ?? 'common'

  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540" role="img" aria-label="DropLink claim ticket">
  <rect width="960" height="540" fill="#090d14"/>
  <rect x="36" y="34" width="892" height="468" rx="22" fill="#111827" stroke="#9dfc77" stroke-width="2"/>
  <path d="M70 142h860M70 392h860" stroke="#293446" stroke-width="2"/>
  <circle cx="800" cy="132" r="74" fill="#153f39" stroke="#6ee7b7" stroke-width="2"/>
  <path d="M786 90h28v58h36l-64 64-64-64h36z" fill="#9dfc77"/>
  <text x="76" y="96" fill="#9dfc77" font-family="monospace" font-size="22">DROPLINK BUILD 106</text>
  <text x="76" y="184" fill="#f8fafc" font-family="Arial, sans-serif" font-size="54" font-weight="700">${escapeXml(drop.title)}</text>
  <text x="76" y="238" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="25">${escapeXml(itemName)} / ${escapeXml(itemRarity.toUpperCase())}</text>
  <text x="76" y="334" fill="#ffffff" font-family="monospace" font-size="30">${escapeXml(drop.claimCode)}</text>
  <text x="76" y="446" fill="#a7f3d0" font-family="monospace" font-size="22">READY ${score.readiness} / RARITY ${score.rarity} / RISK ${score.risk}</text>
  <text x="76" y="478" fill="#94a3b8" font-family="monospace" font-size="18">${escapeXml(drop.rules.join(' + '))}</text>
</svg>`
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}
