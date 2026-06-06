import type { ReactNode } from 'react'

import { Plus, Trash2 } from 'lucide-react'

import { Button } from '@/core/ui/button'
import { Checkbox } from '@/core/ui/checkbox'
import { Input } from '@/core/ui/input'
import { Textarea } from '@/core/ui/textarea'

import type { DropExpiry, DropItem, DropPack, DropRarity, DropRule } from '../data-access/drop-pack'

const rarityOptions: DropRarity[] = ['common', 'rare', 'epic', 'legendary']
const ruleOptions: { label: string; value: DropRule }[] = [
  { label: 'Wallet-bound', value: 'wallet-bound' },
  { label: 'Single claim', value: 'single-claim' },
  { label: 'Creator approval', value: 'creator-approval' },
]

export function DropUiComposer({ drop, updateDrop }: { drop: DropPack; updateDrop: (drop: DropPack) => void }) {
  const updateItem = (itemId: string, patch: Partial<DropItem>) => {
    updateDrop({ ...drop, items: drop.items.map((item) => (item.id === itemId ? { ...item, ...patch } : item)) })
  }
  const addItem = () => {
    updateDrop({
      ...drop,
      items: [...drop.items, { id: crypto.randomUUID(), name: 'New Loot', power: 25, rarity: 'common' }],
    })
  }

  return (
    <section className="min-w-0 space-y-5 rounded-md border border-white/10 bg-slate-950/80 p-4">
      <div>
        <h2 className="text-xl font-semibold text-white">Drop Composer</h2>
        <p className="text-sm text-slate-400">Tune the ticket identity, loot table, expiry, and claim rules.</p>
      </div>
      <div className="grid min-w-0 gap-3 sm:grid-cols-2">
        <Field label="Drop title">
          <Input onChange={(event) => updateDrop({ ...drop, title: event.target.value })} value={drop.title} />
        </Field>
        <Field label="Creator tag">
          <Input
            onChange={(event) => updateDrop({ ...drop, creatorTag: event.target.value })}
            value={drop.creatorTag}
          />
        </Field>
        <Field label="Claim code">
          <Input onChange={(event) => updateDrop({ ...drop, claimCode: event.target.value })} value={drop.claimCode} />
        </Field>
        <Field label="Expiry">
          <select
            className="h-7 w-full min-w-0 rounded-md border border-input bg-input/30 px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
            onChange={(event) => updateDrop({ ...drop, expiry: event.target.value as DropExpiry })}
            value={drop.expiry}
          >
            <option value="24h">24 hours</option>
            <option value="7d">7 days</option>
            <option value="season">Season pass window</option>
          </select>
        </Field>
      </div>
      <Field label="Drop memo">
        <Textarea onChange={(event) => updateDrop({ ...drop, memo: event.target.value })} value={drop.memo} />
      </Field>
      <div className="min-w-0 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="text-sm font-medium text-slate-200">Loot table</div>
          <Button onClick={addItem} size="sm" type="button" variant="secondary">
            <Plus />
            Add item
          </Button>
        </div>
        <div className="space-y-2">
          {drop.items.map((item) => (
            <div
              className="grid min-w-0 gap-2 rounded-md border border-white/10 bg-slate-900/80 p-3 sm:grid-cols-[minmax(0,1fr)_120px_92px_32px]"
              key={item.id}
            >
              <Input onChange={(event) => updateItem(item.id, { name: event.target.value })} value={item.name} />
              <select
                className="h-7 w-full min-w-0 rounded-md border border-input bg-input/30 px-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
                onChange={(event) => updateItem(item.id, { rarity: event.target.value as DropRarity })}
                value={item.rarity}
              >
                {rarityOptions.map((rarity) => (
                  <option key={rarity} value={rarity}>
                    {rarity}
                  </option>
                ))}
              </select>
              <Input
                max={100}
                min={1}
                onChange={(event) => updateItem(item.id, { power: Number(event.target.value) })}
                type="number"
                value={item.power}
              />
              <Button
                aria-label={`Remove ${item.name}`}
                disabled={drop.items.length <= 1}
                onClick={() => updateDrop({ ...drop, items: drop.items.filter((entry) => entry.id !== item.id) })}
                size="icon"
                type="button"
                variant="ghost"
              >
                <Trash2 />
              </Button>
            </div>
          ))}
        </div>
      </div>
      <div className="grid min-w-0 gap-3 sm:grid-cols-3">
        {ruleOptions.map((rule) => (
          <label
            className="flex min-w-0 items-center gap-3 rounded-md border border-white/10 bg-slate-900/70 p-3 text-sm text-slate-200"
            key={rule.value}
          >
            <Checkbox
              checked={drop.rules.includes(rule.value)}
              onCheckedChange={(checked) =>
                updateDrop({
                  ...drop,
                  rules: checked ? [...drop.rules, rule.value] : drop.rules.filter((entry) => entry !== rule.value),
                })
              }
            />
            {rule.label}
          </label>
        ))}
      </div>
    </section>
  )
}

function Field({ children, label }: { children: ReactNode; label: string }) {
  return (
    <label className="grid min-w-0 gap-1 text-xs font-medium text-slate-400 uppercase">
      {label}
      {children}
    </label>
  )
}
