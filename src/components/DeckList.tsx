import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import type { Deck, SlotDist } from '../lib/types'
import DeckCard from './DeckCard'
import { calcDistances } from '../lib/calcDist'

interface Props {
  decks: Deck[]
  ownedByPrisoner: (name: string) => string[]
  onAddDeck: () => void
  onRename: (id: string, name: string) => void
  onRemove: (id: string) => void
  onReorder: (newDecks: Deck[]) => void
  onSlotChange: (deckId: string, prisonerName: string, personaName: string | null) => void
}

export default function DeckList({
  decks, ownedByPrisoner, onAddDeck, onRename, onRemove, onReorder, onSlotChange,
}: Props) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }))
  const distMap = calcDistances(decks)

  const handleDragEnd = (e: DragEndEvent) => {
    const { active, over } = e
    if (!over || active.id === over.id) return
    const oldIndex = decks.findIndex(d => d.id === active.id)
    const newIndex = decks.findIndex(d => d.id === over.id)
    onReorder(arrayMove(decks, oldIndex, newIndex))
  }

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center gap-4 mb-5 flex-wrap">
        <button
          onClick={onAddDeck}
          className="font-orbitron text-[11px] tracking-widest uppercase px-4 py-2 border border-amber-600 dark:border-amber-500 text-amber-700 dark:text-amber-400 rounded-md hover:bg-amber-500/10 transition-all"
        >
          + ADD DECK
        </button>
        <div className="text-xs text-stone-400 dark:text-stone-500 leading-relaxed">
          첫 배치&nbsp;<span className="text-amber-500 font-bold">5</span>
          &nbsp;·&nbsp;거리 5↑&nbsp;<span className="text-green-500 font-bold">초록</span>
          &nbsp;·&nbsp;5↓&nbsp;<span className="text-red-400 font-bold">빨강</span>
          &nbsp;·&nbsp;
          <span className="text-stone-400">왼쪽 ⠿ 드래그로 순서 변경</span>
        </div>
      </div>

      {/* Sortable deck list */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={decks.map(d => d.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-4">
            {decks.map((deck, i) => (
              <DeckCard
                key={deck.id}
                deck={deck}
                deckNumber={i + 1}
                distMap={distMap}
                ownedByPrisoner={ownedByPrisoner}
                onRename={onRename}
                onRemove={onRemove}
                onSlotChange={onSlotChange}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      {decks.length === 0 && (
        <div className="text-center py-16 text-stone-400 dark:text-stone-600 text-sm">
          ADD DECK 버튼으로 덱을 추가하세요
        </div>
      )}
    </div>
  )
}
