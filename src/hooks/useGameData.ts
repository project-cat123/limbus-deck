import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { Deck, OwnedPersona } from '../lib/types'
import { PRISONERS } from '../data/prisoners'

// 현재 prisoners.json에 존재하는 인격명 Set (전체)
const VALID_PERSONA_KEYS = new Set(
  PRISONERS.flatMap(p => p.personas.map(pe => `${p.name}::${pe.name}`))
)

export function useGameData(userId: string) {
  const [owned, setOwned] = useState<OwnedPersona[]>([])
  const [decks, setDecks] = useState<Deck[]>([])
  const [loading, setLoading] = useState(true)

  // ─── Load + 고아 데이터 정리 ─────────────────────────
  const load = useCallback(async () => {
    setLoading(true)
    const [ownedRes, decksRes, slotsRes] = await Promise.all([
      supabase.from('owned_personas').select('*').eq('user_id', userId),
      supabase.from('decks').select('*').eq('user_id', userId).order('order_index'),
      supabase.from('deck_slots').select('*'),
    ])

    const rawOwned: OwnedPersona[] = ownedRes.data ?? []
    const rawDecks = decksRes.data ?? []
    const rawSlots = slotsRes.data ?? []

    // ── 고아 owned_personas 정리 (DB에는 있지만 JSON에 없는 인격) ──
    const orphanOwned = rawOwned.filter(
      o => !VALID_PERSONA_KEYS.has(`${o.prisoner_name}::${o.persona_name}`)
    )
    if (orphanOwned.length > 0) {
      await Promise.all(
        orphanOwned.map(o =>
          supabase.from('owned_personas').delete().eq('id', o.id)
        )
      )
    }
    const cleanOwned = rawOwned.filter(
      o => VALID_PERSONA_KEYS.has(`${o.prisoner_name}::${o.persona_name}`)
    )

    // ── 고아 deck_slots 정리 (JSON에 없는 인격이 슬롯에 선택된 경우) ──
    const orphanSlots = rawSlots.filter(
      s => s.persona_name && !VALID_PERSONA_KEYS.has(`${s.prisoner_name}::${s.persona_name}`)
    )
    if (orphanSlots.length > 0) {
      await Promise.all(
        orphanSlots.map(s =>
          supabase.from('deck_slots').update({ persona_name: null }).eq('id', s.id)
        )
      )
    }
    const cleanSlots = rawSlots.map(s =>
      s.persona_name && !VALID_PERSONA_KEYS.has(`${s.prisoner_name}::${s.persona_name}`)
        ? { ...s, persona_name: null }
        : s
    )

    setOwned(cleanOwned)
    setDecks(
      rawDecks.map(d => ({
        ...d,
        slots: cleanSlots.filter(s => s.deck_id === d.id),
      }))
    )
    setLoading(false)
  }, [userId])

  useEffect(() => { load() }, [load])

  // ─── 단일 토글 ──────────────────────────────────────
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

  // ─── 수감자 전체 선택 ────────────────────────────────
  const selectAllByPrisoner = useCallback(
    async (prisonerName: string) => {
      const prisoner = PRISONERS.find(p => p.name === prisonerName)
      if (!prisoner) return

      const alreadyOwned = new Set(
        owned
          .filter(o => o.prisoner_name === prisonerName)
          .map(o => o.persona_name)
      )
      const toAdd = prisoner.personas.filter(pe => !alreadyOwned.has(pe.name))
      if (toAdd.length === 0) return

      const inserts = toAdd.map(pe => ({
        user_id: userId,
        prisoner_name: prisonerName,
        persona_name: pe.name,
      }))
      const { data } = await supabase
        .from('owned_personas')
        .insert(inserts)
        .select()
      if (data) setOwned(prev => [...prev, ...data])
    },
    [owned, userId]
  )

  // ─── 수감자 전체 해제 ────────────────────────────────
  const deselectAllByPrisoner = useCallback(
    async (prisonerName: string) => {
      await supabase
        .from('owned_personas')
        .delete()
        .eq('user_id', userId)
        .eq('prisoner_name', prisonerName)

      setOwned(prev => prev.filter(o => o.prisoner_name !== prisonerName))

      // 덱 슬롯에서도 해당 수감자 선택 초기화
      setDecks(prev =>
        prev.map(d => ({
          ...d,
          slots: d.slots.map(s =>
            s.prisoner_name === prisonerName ? { ...s, persona_name: null } : s
          ),
        }))
      )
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

  const reorderDecks = useCallback(async (newDecks: Deck[]) => {
    const updated = newDecks.map((d, i) => ({ ...d, order_index: i }))
    setDecks(updated)
    await Promise.all(
      updated.map(d =>
        supabase.from('decks').update({ order_index: d.order_index }).eq('id', d.id)
      )
    )
  }, [])

  const updateSlot = useCallback(
    async (deckId: string, prisonerName: string, personaName: string | null) => {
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
      const deck = decks.find(d => d.id === deckId)
      const slot = deck?.slots.find(s => s.prisoner_name === prisonerName)
      if (slot) {
        await supabase.from('deck_slots').update({ persona_name: personaName }).eq('id', slot.id)
      } else {
        await supabase.from('deck_slots').insert({ deck_id: deckId, prisoner_name: prisonerName, persona_name: personaName })
      }
    },
    [decks]
  )

  return {
    owned, decks, loading,
    toggleOwned, isOwned, ownedByPrisoner,
    selectAllByPrisoner, deselectAllByPrisoner,
    addDeck, removeDeck, renameDeck, reorderDecks,
    updateSlot,
  }
}

