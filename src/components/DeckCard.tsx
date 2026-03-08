import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Deck, SlotDist } from '../lib/types'
import { PRISONERS } from '../data/prisoners'
import DistBadge from './DistBadge'

interface Props {
  deck: Deck
  deckNumber: number
  distMap: Map<string, SlotDist>
  ownedByPrisoner: (name: string) => string[]
  onRename: (id: string, name: string) => void
  onRemove: (id: string) => void
  onSlotChange: (deckId: string, prisonerName: string, personaName: string | null) => void
}

export default function DeckCard({
  deck, deckNumber, distMap, ownedByPrisoner, onRename, onRemove, onSlotChange,
}: Props) {
  const [localName, setLocalName] = useState(deck.name)

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: deck.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : undefined,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white dark:bg-[#12121a] border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden shadow-sm"
    >
      {/* ── 헤더 ── */}
      <div className="flex items-center gap-3 px-4 py-3 bg-stone-50 dark:bg-[#1a1a26] border-b border-stone-200 dark:border-stone-800">
        <button
          {...attributes}
          {...listeners}
          className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-grab active:cursor-grabbing px-1 touch-none"
          title="드래그하여 순서 변경"
        >
          <GripIcon />
        </button>
        <span className="font-orbitron text-base font-black text-amber-600 dark:text-amber-400 min-w-[28px]">
          #{deckNumber}
        </span>
        <input
          className="flex-1 bg-transparent border-b border-transparent focus:border-amber-500 dark:focus:border-amber-400 outline-none text-sm font-medium text-stone-800 dark:text-stone-100 px-1 py-0.5 transition-colors"
          value={localName}
          onChange={e => setLocalName(e.target.value)}
          onBlur={() => onRename(deck.id, localName)}
          placeholder="덱 이름"
        />
        <button
          onClick={() => onRemove(deck.id)}
          className="text-xs px-2.5 py-1 rounded border border-red-400/40 text-red-400 hover:bg-red-500/10 transition-colors"
        >
          삭제
        </button>
      </div>

      {/* ── 슬롯 그리드: 6열, 수감자별 [이름 / select+배지] ── */}
      <div className="grid grid-cols-6">
        {PRISONERS.map((prisoner) => {
          const slot = deck.slots.find(s => s.prisoner_name === prisoner.name)
          const currentVal = slot?.persona_name ?? ''
          const ownedPersonas = ownedByPrisoner(prisoner.name)
          const distKey = `${deck.id}::${prisoner.name}`
          const dist: SlotDist = distMap.get(distKey) ?? { value: null, state: 'empty' }

          return (
            <div
              key={prisoner.name}
              className="flex flex-col border-r border-b border-stone-100 dark:border-stone-800/60 last:border-r-0"
            >
              {/* 이름 배지 */}
              <div
                className="py-1.5 text-center text-[11px] font-bold text-white leading-tight tracking-wide"
                style={{ backgroundColor: prisoner.bg }}
              >
                {prisoner.name}
              </div>

              {/* select + 거리 배지 */}
              <div className="flex items-center gap-1 px-1.5 py-1.5 bg-white dark:bg-[#12121a]">
                <select
                  value={currentVal}
                  onChange={e => onSlotChange(deck.id, prisoner.name, e.target.value || null)}
                  className="flex-1 min-w-0 text-[11px] bg-stone-50 dark:bg-[#1a1a26] border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 rounded px-1 py-1 outline-none focus:border-amber-500 dark:focus:border-amber-400 transition-colors cursor-pointer"
                >
                  <option value="">-- 선택 --</option>
                  {ownedPersonas.map(name => {
                    const persona = prisoner.personas.find(p => p.name === name)
                    return (
                      <option key={name} value={name}>
                        [{persona?.tier ?? '?'}성] {name}
                      </option>
                    )
                  })}
                </select>
                <DistBadge dist={dist} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function GripIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <circle cx="4" cy="3" r="1.2"/><circle cx="10" cy="3" r="1.2"/>
      <circle cx="4" cy="7" r="1.2"/><circle cx="10" cy="7" r="1.2"/>
      <circle cx="4" cy="11" r="1.2"/><circle cx="10" cy="11" r="1.2"/>
    </svg>
  )
}
