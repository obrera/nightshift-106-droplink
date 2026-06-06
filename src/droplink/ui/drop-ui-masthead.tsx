import { Link2, PackagePlus, ShieldCheck } from 'lucide-react'

export function DropUiMasthead() {
  return (
    <section className="border-b border-white/10 bg-[#07100d]">
      <div className="mx-auto grid min-h-[260px] w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-md border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-100">
            <PackagePlus className="size-4" />
            Solana game loot-drop forge
          </div>
          <div className="space-y-3">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl">DropLink</h1>
            <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Compose a claimable game loot pack, preview the metadata and SVG media, then mint an MPL Core devnet claim
              ticket with the connected wallet.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
          <div className="rounded-md border border-cyan-300/20 bg-cyan-300/10 p-4">
            <Link2 className="mb-8 size-5 text-cyan-200" />
            Share code and claim route preview
          </div>
          <div className="rounded-md border border-emerald-300/20 bg-emerald-300/10 p-4">
            <ShieldCheck className="mb-8 size-5 text-emerald-200" />
            Wallet-bound MPL Core ticket mint
          </div>
        </div>
      </div>
    </section>
  )
}
