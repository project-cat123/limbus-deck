import pako from 'pako'
import { PRISONERS } from '../data/prisoners'

const TOTAL_BITS = 560       // 46 * 12 + 8
const BITS_PER_PRISONER = 46

// ── 복호화: 덱 코드 → 수감자별 persona release_order 맵 ──────────────────
export function decodeDeckCode(deckCode: string): Map<string, number> {
  // 1) base64 decode
  const step1 = base64ToBytes(deckCode)
  // 2) gzip decompress
  const step2 = pako.inflate(step1)
  // 3) base64 decode again
  const step3 = base64ToBytes(new TextDecoder().decode(step2))
  // 4) bytes → bit string
  const bits = Array.from(step3)
    .map(b => b.toString(2).padStart(8, '0'))
    .join('')

  if (bits.length < TOTAL_BITS) {
    throw new Error(`비트 길이 오류: ${bits.length} (예상 ${TOTAL_BITS})`)
  }

  const result = new Map<string, number>()

  PRISONERS.forEach((prisoner, i) => {
    const offset = i * BITS_PER_PRISONER
    // 5~8 비트 (0-indexed: 4~7)
    const personaBits = bits.slice(offset + 4, offset + 8)
    const order = parseInt(personaBits, 2)
    if (order > 0) {
      result.set(prisoner.name, order)
    }
  })

  return result
}

// release_order 맵 → 인격 이름 맵으로 변환
export function orderMapToPersonaNames(
  orderMap: Map<string, number>
): Map<string, string> {
  const nameMap = new Map<string, string>()
  PRISONERS.forEach(prisoner => {
    const order = orderMap.get(prisoner.name)
    if (!order) return
    const persona = prisoner.personas.find(p => p.release_order === order)
    if (persona) nameMap.set(prisoner.name, persona.name)
  })
  return nameMap
}

// ── 암호화: 수감자별 인격 선택 → 덱 코드 ────────────────────────────────
// slots: { prisonerName → personaName | null }
export function encodeDeckCode(slots: Record<string, string | null>): string {
  let bits = ''

  PRISONERS.forEach(prisoner => {
    const personaName = slots[prisoner.name] ?? null
    const persona = personaName
      ? prisoner.personas.find(p => p.name === personaName)
      : null
    const order = persona?.release_order ?? 0

    // 46비트 구조
    // 0~3:  0000
    // 4~7:  인격 release_order (4비트)
    // 8~11: 편성 순서 (0 = 편성 안 함, 여기선 항상 0)
    // 12~45: 나머지 0
    const prisonerBits =
      '0000' +
      order.toString(2).padStart(4, '0') +
      '0'.repeat(38)

    bits += prisonerBits
  })

  // 마지막 8비트 더미
  bits += '00000000'

  // 1) bits → bytes
  const byteArray = new Uint8Array(bits.length / 8)
  for (let i = 0; i < byteArray.length; i++) {
    byteArray[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2)
  }

  // 2) base64 encode
  const b64 = bytesToBase64(byteArray)

  // 3) gzip compress
  const compressed = pako.gzip(new TextEncoder().encode(b64))

  // 4) base64 encode
  return bytesToBase64(compressed)
}

// ── helpers ───────────────────────────────────────────────────────────────
function base64ToBytes(b64: string): Uint8Array {
  const binary = atob(b64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach(b => (binary += String.fromCharCode(b)))
  return btoa(binary)
}
