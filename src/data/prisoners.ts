import rawData from './prisoners.json'

export interface Persona {
  tier: 1 | 2 | 3
  name: string
}

export interface Prisoner {
  name: string
  bg: string
  personas: Persona[]
}

// 인격 데이터는 prisoners.json에서 관리합니다.
// 게임 업데이트 시 prisoners.json만 수정하세요.
export const PRISONERS: Prisoner[] = rawData as Prisoner[]

export const PRISONER_NAMES = PRISONERS.map(p => p.name)
