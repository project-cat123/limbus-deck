export interface OwnedPersona {
  id: string
  prisoner_name: string
  persona_name: string
}

export interface DeckSlot {
  id: string
  deck_id: string
  prisoner_name: string
  persona_name: string | null
}

export interface Deck {
  id: string
  name: string
  order_index: number
  slots: DeckSlot[]
}

// Distance badge state
export type DistState = 'first' | 'ok' | 'warn' | 'empty'

export interface SlotDist {
  value: number | null  // null = empty, 5 = first
  state: DistState
}
