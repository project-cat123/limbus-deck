import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Deck, SlotDist } from '../lib/types'
import { PRISONERS } from '../data/prisoners'
import DistBadge from './DistBadge'
import { encodeDeckCode, decodeDeckCode, orderMapToPersonaNames } from '../lib/deckCode'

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
  const [importOpen, setImportOpen] = useState(false)
  const [importInput, setImportInput] = useState('')
  const [importError, setImportError] = useState('')
  const [copyMsg, setCopyMsg] = useState('')

  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: deck.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : undefined,
  }

  // ── Export: 현재 슬롯 → 덱 코드 복사 ──────────────────────────────
  const handleExport = async () => {
    try {
      const slots: Record<string, string | null> = {}
      PRISONERS.forEach(p => {
        const slot = deck.slots.find(s => s.prisoner_name === p.name)
        slots[p.name] = slot?.persona_name ?? null
      })
      const code = encodeDeckCode(slots)
      await navigator.clipboard.writeText(code)
      setCopyMsg('복사됨!')
      setTimeout(() => setCopyMsg(''), 2000)
    } catch (e) {
      setCopyMsg('복사 실패')
      setTimeout(() => setCopyMsg(''), 2000)
    }
  }

  // ── Import: 덱 코드 → 슬롯 적용 ───────────────────────────────────
  const handleImport = () => {
    setImportError('')
    try {
      const orderMap = decodeDeckCode(importInput.trim())
      const nameMap = orderMapToPersonaNames(orderMap)

      PRISONERS.forEach(prisoner => {
        const personaName = nameMap.get(prisoner.name) ?? null
        onSlotChange(deck.id, prisoner.name, personaName)
      })

      setImportOpen(false)
      setImportInput('')
    } catch (e) {
      setImportError('코드가 올바르지 않습니다. 다시 확인해주세요.')
    }
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white dark:bg-[#12121a] border border-stone-200 dark:border-stone-800 rounded-xl overflow-hidden shadow-sm"
    >
      {/* ── 헤더 ── */}
      <div className="flex items-center gap-2 px-3 py-2 bg-stone-50 dark:bg-[#1a1a26] border-b border-stone-200 dark:border-stone-800">
        <button
          {...attributes}
          {...listeners}
          className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 cursor-grab active:cursor-grabbing px-1 touch-none flex-shrink-0"
          title="드래그하여 순서 변경"
        >
          <GripIcon />
        </button>
        <span className="font-orbitron text-sm font-black text-amber-600 dark:text-amber-400 flex-shrink-0">
          #{deckNumber}
        </span>
        <input
          className="flex-1 min-w-0 bg-transparent border-b border-transparent focus:border-amber-500 dark:focus:border-amber-400 outline-none text-sm font-medium text-stone-800 dark:text-stone-100 px-1 py-0.5 transition-colors"
          value={localName}
          onChange={e => setLocalName(e.target.value)}
          onBlur={() => onRename(deck.id, localName)}
          placeholder="덱 이름"
        />
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={() => { setImportOpen(o => !o); setImportError('') }}
            className={[
              'text-xs px-2.5 py-1 rounded border transition-colors whitespace-nowrap',
              importOpen
                ? 'border-sky-500 bg-sky-500/10 text-sky-600 dark:text-sky-400'
                : 'border-sky-400/50 text-sky-600 dark:text-sky-400 hover:bg-sky-500/10',
            ].join(' ')}
          >
            덱 코드 생성
          </button>
          <button
            onClick={handleExport}
            className="text-xs px-2.5 py-1 rounded border border-amber-400/50 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition-colors whitespace-nowrap"
          >
            {copyMsg || '복사하기'}
          </button>
          <button
            onClick={() => onRemove(deck.id)}
            className="text-xs px-2.5 py-1 rounded border border-red-400/40 text-red-400 hover:bg-red-500/10 transition-colors whitespace-nowrap"
          >
            삭제
          </button>
        </div>
      </div>

      {/* ── Import 입력창 ── */}
      {importOpen && (
        <div className="px-4 py-3 bg-stone-50 dark:bg-[#16162a] border-b border-stone-200 dark:border-stone-800 flex flex-col gap-2">
          <p className="text-xs text-stone-500 dark:text-stone-400">
            게임에서 복사한 덱 코드를 붙여넣으세요. 기존 선택이 덮어씌워집니다.
          </p>
          <div className="flex gap-2">
            <input
              value={importInput}
              onChange={e => setImportInput(e.target.value)}
              placeholder="덱 코드 입력..."
              className="flex-1 text-xs bg-white dark:bg-[#1a1a26] border border-stone-300 dark:border-stone-700 rounded px-3 py-1.5 outline-none focus:border-amber-500 dark:focus:border-amber-400 text-stone-800 dark:text-stone-100 font-mono"
            />
            <button
              onClick={handleImport}
              disabled={!importInput.trim()}
              className="text-xs px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white font-medium transition-colors"
            >
              적용
            </button>
            <button
              onClick={() => { setImportOpen(false); setImportInput(''); setImportError('') }}
              className="text-xs px-2 py-1.5 rounded border border-stone-300 dark:border-stone-700 text-stone-500 hover:text-stone-700 dark:hover:text-stone-300 transition-colors"
            >
              취소
            </button>
          </div>
          {importError && (
            <p className="text-xs text-red-400">{importError}</p>
          )}
        </div>
      )}

      {/* ── 슬롯 그리드 ── */}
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

