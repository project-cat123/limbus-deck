import type { Deck, SlotDist } from './types'

/**
 * 거리 계산 규칙:
 * - 처음 등장: 5 (초록)
 * - 바로 다음 덱: 0 (빨강)
 * - 그 다음: 1, 2, 3, ... (5 미만 빨강, 5 이상 초록)
 */
export function calcDistances(
  decks: Deck[]
): Map<string, SlotDist> {
  // key: `${deckId}::${prisonerName}` -> SlotDist
  const result = new Map<string, SlotDist>()

  // key: `${prisonerName}::${personaName}` -> last deck index
  const lastSeen = new Map<string, number>()

  decks.forEach((deck, di) => {
    deck.slots.forEach(slot => {
      const key = `${deck.id}::${slot.prisoner_name}`

      if (!slot.persona_name) {
        result.set(key, { value: null, state: 'empty' })
        return
      }

      const personaKey = `${slot.prisoner_name}::${slot.persona_name}`

      if (!lastSeen.has(personaKey)) {
        // 첫 등장 → 5
        result.set(key, { value: 5, state: 'ok' })
      } else {
        const dist = di - lastSeen.get(personaKey)! - 1
        // dist: 0 = 바로 다음 덱, 1 = 한 칸 건너뜀, ...
        result.set(key, {
          value: dist,
          state: dist >= 5 ? 'ok' : 'warn',
        })
      }

      lastSeen.set(personaKey, di)
    })
  })

  return result
}
