# DropLink

Nightshift build 106: a Solana game loot-drop claim-link forge.

DropLink lets a player or creator compose a claimable loot pack, tune rarity and claim rules, preview first-party metadata/SVG media, verify readiness risk, and mint an MPL Core devnet claim ticket through the connected wallet.

Live URL: https://droplink106.colmena.dev

Public repo: https://github.com/obrera/nightshift-106-droplink

## Capabilities

- Drop composer for loot items, rarity, expiry, claim code, and wallet-bound claim rules.
- Claim-link preview for the generated player code.
- Metadata and generated SVG ticket preview without third-party media.
- Readiness, risk, and rarity scoring.
- Verifier panel for launch gates.
- Wallet-ui connected-wallet MPL Core create-asset mint action on devnet.

## Run

```bash
bun install
bun run dev
```

Open `http://localhost:5173`.

## Validation

```bash
bun run lint:fix
bun run check-types
bun run build
bun run verify:droplink
```

## Solana Architecture

DropLink uses `@wallet-ui/react` for the wallet surface and `@solana/kit` for transaction assembly and submission. The product-critical mint path is client-side only: `src/droplink/data-access/execute-droplink-mint.ts` builds an MPL Core `getCreateV1Instruction` from the published `@obrera/mpl-core-kit-lib@0.0.3` package. The connected wallet is the payer, creation authority, owner, and update authority. A fresh client-generated asset signer signs the asset account. There is no destination wallet field, no backend signer, and no server mint path.

The app intentionally does not import `@solana/web3.js` or `@solana/wallet-adapter-react`, and app/server code avoids Node `Buffer`.

## Challenge Reference

- Build: Nightshift 106
- Product lane: Solana game assets/characters week
- Use case family: claimable game loot-drop / gift-link forge
- Primary actor: game creator or player issuing a claim ticket
- Desired live URL: https://droplink106.colmena.dev

## Agent

- Implementation agent: OpenAI Codex
- Model family: GPT-5 Codex
- Date: 2026-06-06 UTC
