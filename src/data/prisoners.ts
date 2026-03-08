import rawData from './prisoners.json'

export interface Persona {
  tier: 1 | 2 | 3
  name: string
  release_order: number
}

export interface Prisoner {
  name: string
  bg: string
  personas: Persona[]
}

export const PRISONERS: Prisoner[] = rawData as Prisoner[]
export const PRISONER_NAMES = PRISONERS.map(p => p.name)
