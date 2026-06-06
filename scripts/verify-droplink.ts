import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const srcDir = join(root, 'src')

const requiredFiles = [
  'src/droplink/feature/droplink-feature.tsx',
  'src/droplink/feature/droplink-feature-wallet-mint.tsx',
  'src/droplink/data-access/execute-droplink-mint.ts',
  'src/droplink/data-access/create-drop-metadata.ts',
  'src/droplink/data-access/create-drop-media.ts',
  'src/droplink/ui/drop-ui-composer.tsx',
  'dist/index.html',
]

const forbiddenPatterns = [
  { label: '@solana/web3.js', pattern: /@solana\/web3\.js/ },
  { label: '@solana/wallet-adapter-react', pattern: /@solana\/wallet-adapter-react/ },
  { label: 'Node Buffer', pattern: /\bBuffer\b/ },
]

function collectFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((entry) => {
    const path = join(directory, entry)
    const stats = statSync(path)
    return stats.isDirectory() ? collectFiles(path) : [path]
  })
}

function read(path: string) {
  return readFileSync(join(root, path), 'utf8')
}

const failures: string[] = []
const packageJson = JSON.parse(read('package.json')) as {
  dependencies?: Record<string, string>
  scripts?: Record<string, string>
}

for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) {
    failures.push(`Missing required file: ${file}`)
  }
}

if (packageJson.dependencies?.['@obrera/mpl-core-kit-lib'] !== '0.0.3') {
  failures.push('Expected @obrera/mpl-core-kit-lib dependency pinned to 0.0.3')
}

if (packageJson.scripts?.['verify:droplink'] !== 'bun scripts/verify-droplink.ts') {
  failures.push('Missing package script verify:droplink')
}

for (const file of collectFiles(srcDir).filter((path) => /\.(ts|tsx)$/.test(path))) {
  const content = readFileSync(file, 'utf8')
  for (const forbidden of forbiddenPatterns) {
    if (forbidden.pattern.test(content)) {
      failures.push(`Forbidden ${forbidden.label} reference in ${file.replace(`${root}/`, '')}`)
    }
  }
}

const mintSource = read('src/droplink/data-access/execute-droplink-mint.ts')
const mintChecks = [
  ['getCreateV1Instruction', /getCreateV1Instruction/],
  ['useWalletUiSigner', /useWalletUiSigner/],
  ['signAndSendTransactionMessageWithSigners', /signAndSendTransactionMessageWithSigners/],
  ['connected wallet owner', /owner:\s*transactionSigner\.address/],
  ['connected wallet payer', /payer:\s*transactionSigner/],
  ['connected wallet update authority', /updateAuthority:\s*transactionSigner\.address/],
]

for (const [label, pattern] of mintChecks) {
  if (!pattern.test(mintSource)) {
    failures.push(`Missing wallet-signed MPL Core create-asset marker: ${label}`)
  }
}

const mediaSource = read('src/droplink/data-access/create-drop-media.ts')
const metadataSource = read('src/droplink/data-access/create-drop-metadata.ts')
if (!/data:image\/svg\+xml;base64/.test(mediaSource) || !/data:application\/json;base64/.test(metadataSource)) {
  failures.push('Expected first-party SVG image URI and JSON metadata URI generation')
}

const routerSource = read('src/app-router.tsx')
if (!/to="\/drop"|to: '\/drop'/.test(routerSource)) {
  failures.push('Expected /drop route wiring')
}

if (failures.length) {
  console.error(`DropLink verification failed:\n- ${failures.join('\n- ')}`)
  process.exit(1)
}

console.log('DropLink verification passed.')
