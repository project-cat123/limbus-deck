import { PRISONERS } from '../data/prisoners'

interface Props {
  isOwned: (prisonerName: string, personaName: string) => boolean
  toggleOwned: (prisonerName: string, personaName: string, checked: boolean) => void
}

const TIER_STYLE = {
  3: 'bg-yellow-900/30 text-yellow-400 border border-yellow-600/40',
  2: 'bg-red-900/30 text-red-400 border border-red-600/40',
  1: 'bg-slate-700/40 text-slate-400 border border-slate-500/40',
} as const

export default function PrisonerGrid({ isOwned, toggleOwned }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
      {PRISONERS.map(prisoner => (
        <div
          key={prisoner.name}
          className="bg-white dark:bg-[#12121a] border border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden"
        >
          {/* Header */}
          <div
            className="px-3 py-2 flex items-center gap-2"
            style={{ backgroundColor: prisoner.bg }}
          >
            <span className="text-white font-bold text-[13px] tracking-wide leading-none">
              {prisoner.name}
            </span>
          </div>

          {/* Persona list */}
          <div className="py-1">
            {prisoner.personas.map(persona => {
              const owned = isOwned(prisoner.name, persona.name)
              return (
                <label
                  key={persona.name}
                  className="flex items-center gap-2 px-3 py-[5px] cursor-pointer hover:bg-stone-50 dark:hover:bg-white/5 transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={owned}
                    onChange={e => toggleOwned(prisoner.name, persona.name, e.target.checked)}
                    className="w-3 h-3 accent-amber-500 cursor-pointer flex-shrink-0"
                  />
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded flex-shrink-0 ${TIER_STYLE[persona.tier]}`}>
                    {persona.tier}성
                  </span>
                  <span className={`text-[11px] leading-tight ${owned ? 'text-stone-800 dark:text-stone-100' : 'text-stone-400 dark:text-stone-600'}`}>
                    {persona.name}
                  </span>
                </label>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
