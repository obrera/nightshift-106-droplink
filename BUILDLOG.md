# Nightshift Build 106: DropLink

## Metadata

- Build: 106
- Name: DropLink
- Repo: obrera/nightshift-106-droplink
- Desired live URL: https://droplink106.colmena.dev
- Agent: OpenAI Codex
- Model: GPT-5 Codex
- Started: 2026-06-06T00:00:00Z
- Latest log entry: 2026-06-06T01:21:40Z
- NFT/game-use case family: claimable Solana game loot-drop / gift-link ticket
- Primary actor: creator or player issuing a claimable loot pack

## Scorecard

- Drop composer with loot, rarity, expiry, and claim rules: implemented
- Share/claim link preview: implemented
- First-party metadata and SVG media preview: implemented
- Readiness, risk, and rarity scoring: implemented
- Verifier for claim rules and launch gates: implemented
- Wallet-ui connection: implemented
- Client-side wallet-signed MPL Core devnet create-asset path: implemented
- Required `@obrera/mpl-core-kit-lib` dependency: pinned to 0.0.3
- Forbidden imports `@solana/web3.js` and `@solana/wallet-adapter-react`: not used
- Backend signer/server mint: not used
- Live mint proof: blocked in this environment because no interactive browser wallet is available
- Dokploy deployment: completed, live URL returned HTTP 200

## Log

- 2026-06-06T00:00:00Z - Inspected the Vite/Solana Kit/wallet-ui starter and existing shell/routing conventions.
- 2026-06-06T00:00:00Z - Installed published `@obrera/mpl-core-kit-lib@0.0.3` from npm.
- 2026-06-06T00:00:00Z - Added feature-based DropLink implementation under `src/droplink/{data-access,feature,ui,util}`.
- 2026-06-06T00:00:00Z - Added client-side wallet-signed MPL Core `getCreateV1Instruction` mint path with connected wallet as payer, owner, authority, and update authority.
- 2026-06-06T00:00:00Z - Added README, BUILDLOG, Dockerfile, docker-compose.yml, static Bun server, and `verify:droplink` checks.
- 2026-06-06T01:13:23Z - Deployed via Dokploy compose `KbnkYAenhLCGRJLHi7oMy`; `https://droplink106.colmena.dev` returned HTTP 200.
- 2026-06-06T01:21:40Z - Tightened mobile width constraints around DropLink grids, panels, claim URLs, wallet addresses, and generated metadata after visual QA found oversized internal scroll content.

## Solana Notes

The primary action is minting a DropLink claim/drop ticket as an MPL Core devnet asset. The app uses wallet-ui to obtain the connected account and signer, generates the asset signer client-side, creates first-party JSON metadata and SVG media as data URIs, and sends the transaction with `signAndSendTransactionMessageWithSigners`. Ownership matters because the minted ticket represents the wallet-bound right to claim or prove a loot drop. The owner can later present the ticket address/signature as a game claim artifact without trusting a server-side issuer.

No live mint proof was executed during implementation because this terminal environment has no interactive wallet session. The real wallet-signed client path is implemented and covered by `bun run verify:droplink`.
