import type { SlotDist } from '../lib/types'

const STYLE: Record<string, string> = {
  ok:    'bg-green-900/30 border-green-500/50 text-green-400',
  warn:  'bg-red-900/30 border-red-500/50 text-red-400',
  first: 'bg-amber-900/20 border-amber-500/40 text-amber-400',
  empty: 'border-stone-700 text-stone-600',
}

export default function DistBadge({ dist }: { dist: SlotDist }) {
  const cls = STYLE[dist.state] ?? STYLE.empty
  return (
    <div className={`w-7 h-7 flex-shrink-0 flex items-center justify-center rounded font-orbitron text-[11px] font-bold border transition-all duration-300 ${cls}`}>
      {dist.state === 'empty' ? '–' : dist.value}
    </div>
  )
}
