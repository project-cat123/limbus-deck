import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Deck, DeckSlot, OwnedPersona } from '../lib/types'
import { PRISONERS } from '../data/prisoners'

export function useGameData(userId: string) {
  const [owned, setOwned] = useState<OwnedPersona[]>([])
  const [decks, setDecks] = useState<Deck[]>([])
  const [loading, setLoading] = useState(true)

  // ─── Load ───────────────────────────────────────────
  const load = useCallback(async () => {
    setLoading(true)
    const [ownedRes, decksRes, slotsRes] = await Promise.all([
      supabase.from('owned_personas').select('*').eq('user_id', userId),
      supabase.from('decks').select('*').eq('user_id', userId).order('order_index'),
      supabase.from('deck_slots').select('*'),
    ])

    setOwned(ownedRes.data ?? [])

    const rawDecks = decksRes.data ?? []
    const rawSlots = slotsRes.data ?? []

    setDecks(
      rawDecks.map(d => ({
        ...d,
        slots: rawSlots.filter(s => s.deck_id === d.id),
      }))
    )
    setLoading(false)
  }, [userId])

  useEffect(() => { load() }, [load])

  // ─── Owned Personas ─────────────────────────────────
  const toggleOwned = useCallback(
    async (prisonerName: string, personaName: string, checked: boolean) => {
      if (checked) {
        const { data } = await supabase
          .from('owned_personas')
          .insert({ user_id: userId, prisoner_name: prisonerName, persona_name: personaName })
          .select()
          .single()
        if (data) setOwned(prev => [...prev, data])
      } else {
        await supabase
          .from('owned_personas')
          .delete()
          .eq('user_id', userId)
          .eq('prisoner_name', prisonerName)
          .eq('persona_name', personaName)
        setOwned(prev =>
          prev.filter(o => !(o.prisoner_name === prisonerName && o.persona_name === personaName))
        )
        // Clear deck slots that used this persona
        setDecks(prev =>
          prev.map(d => ({
            ...d,
            slots: d.slots.map(s =>
              s.prisoner_name === prisonerName && s.persona_name === personaName
                ? { ...s, persona_name: null }
                : s
            ),
          }))
        )
      }
    },
    [userId]
  )

  const isOwned = useCallback(
    (prisonerName: string, personaName: string) =>
      owned.some(o => o.prisoner_name === prisonerName && o.persona_name === personaName),
    [owned]
  )

  const ownedByPrisoner = useCallback(
    (prisonerName: string) =>
      owned.filter(o => o.prisoner_name === prisonerName).map(o => o.persona_name),
    [owned]
  )

  // ─── Decks ──────────────────────────────────────────
  const addDeck = useCallback(async () => {
    const maxOrder = decks.reduce((m, d) => Math.max(m, d.order_index), -1)
    const { data: deckData } = await supabase
      .from('decks')
      .insert({ user_id: userId, name: `덱 ${decks.length + 1}`, order_index: maxOrder + 1 })
      .select()
      .single()
    if (!deckData) return

    // Create default slots for all 12 prisoners
    const slotInserts = PRISONERS.map(p => ({
      deck_id: deckData.id,
      prisoner_name: p.name,
      persona_name: null,
    }))
    const { data: slotsData } = await supabase
      .from('deck_slots')
      .insert(slotInserts)
      .select()

    setDecks(prev => [...prev, { ...deckData, slots: slotsData ?? [] }])
  }, [decks, userId])

  const removeDeck = useCallback(async (deckId: string) => {
    await supabase.from('decks').delete().eq('id', deckId)
    setDecks(prev => prev.filter(d => d.id !== deckId))
  }, [])

  const renameDeck = useCallback(async (deckId: string, name: string) => {
    await supabase.from('decks').update({ name }).eq('id', deckId)
    setDecks(prev => prev.map(d => (d.id === deckId ? { ...d, name } : d)))
  }, [])

  // Reorder decks after drag
  const reorderDecks = useCallback(
    async (newDecks: Deck[]) => {
      const updated = newDecks.map((d, i) => ({ ...d, order_index: i }))
      setDecks(updated)
      await Promise.all(
        updated.map(d =>
          supabase.from('decks').update({ order_index: d.order_index }).eq('id', d.id)
        )
      )
    },
    []
  )

  // ─── Deck Slots ─────────────────────────────────────
  const updateSlot = useCallback(
    async (deckId: string, prisonerName: string, personaName: string | null) => {
      // Optimistic update
      setDecks(prev =>
        prev.map(d =>
          d.id !== deckId
            ? d
            : {
                ...d,
                slots: d.slots.map(s =>
                  s.prisoner_name === prisonerName ? { ...s, persona_name: personaName } : s
                ),
              }
        )
      )

      // Find existing slot
      const deck = decks.find(d => d.id === deckId)
      const slot = deck?.slots.find(s => s.prisoner_name === prisonerName)

      if (slot) {
        await supabase
          .from('deck_slots')
          .update({ persona_name: personaName })
          .eq('id', slot.id)
      } else {
        await supabase
          .from('deck_slots')
          .insert({ deck_id: deckId, prisoner_name: prisonerName, persona_name: personaName })
      }
    },
    [decks]
  )

  return {
    owned, decks, loading,
    toggleOwned, isOwned, ownedByPrisoner,
    addDeck, removeDeck, renameDeck, reorderDecks,
    updateSlot,
  }
}
