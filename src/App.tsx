import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import PrisonerGrid from './components/PrisonerGrid'
import DeckList from './components/DeckList'
import { useGameData } from './hooks/useGameData'

type Page = 'personas' | 'decks'

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: 'personas', label: '보유 인격' },
  { id: 'decks',    label: '덱 구성'  },
]

function AppInner({ user }: { user: User }) {
  const [page, setPage] = useState<Page>('personas')
  const {
    decks, loading,
    isOwned, ownedByPrisoner, toggleOwned,
    selectAllByPrisoner, deselectAllByPrisoner,
    addDeck, removeDeck, renameDeck, reorderDecks, updateSlot,
  } = useGameData(user.id)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64 text-stone-400 text-sm">
        불러오는 중...
      </div>
    )
  }

  return (
    <main className="max-w-[1600px] mx-auto px-4 pt-2 pb-10">
      {/* Tab nav */}
      <div className="flex gap-1 border-b border-stone-200 dark:border-stone-800 mb-6">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={[
              'px-5 py-2.5 text-sm font-medium transition-all border-b-2 -mb-px',
              page === item.id
                ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-stone-400 hover:text-stone-600 dark:hover:text-stone-300',
            ].join(' ')}
          >
            {item.label}
          </button>
        ))}
      </div>

      {page === 'personas' && (
        <PrisonerGrid
          isOwned={isOwned}
          toggleOwned={toggleOwned}
          selectAllByPrisoner={selectAllByPrisoner}
          deselectAllByPrisoner={deselectAllByPrisoner}
        />
      )}

      {page === 'decks' && (
        <DeckList
          decks={decks}
          ownedByPrisoner={ownedByPrisoner}
          onAddDeck={addDeck}
          onRename={renameDeck}
          onRemove={removeDeck}
          onReorder={reorderDecks}
          onSlotChange={updateSlot}
        />
      )}
    </main>
  )
}

export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setAuthLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  if (authLoading) return null
  if (!user) return <Auth />

  const avatar = user.user_metadata?.avatar_url as string | undefined
  const displayName =
    (user.user_metadata?.full_name as string) ||
    (user.user_metadata?.name as string) ||
    user.email ||
    '수감자'

  return (
    <div className="min-h-screen transition-colors duration-300">
      <header className="sticky top-0 z-50 border-b border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-[#0a0a0f]/90 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center gap-4">
          <h1 className="font-orbitron text-base font-black text-amber-600 dark:text-amber-400 tracking-widest uppercase flex-1">
            Limbus Deck
          </h1>

          <button
            onClick={() => setDark(d => !d)}
            className="text-xs px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
          >
            {dark ? '☀️ 라이트' : '🌙 다크'}
          </button>

          <div className="flex items-center gap-2">
            {avatar && (
              <img src={avatar} alt="avatar" className="w-7 h-7 rounded-full object-cover" />
            )}
            <span className="text-xs text-stone-500 dark:text-stone-400 max-w-[120px] truncate hidden sm:block">
              {displayName}
            </span>
            <button
              onClick={() => supabase.auth.signOut()}
              className="text-xs px-2.5 py-1 rounded border border-stone-300 dark:border-stone-700 text-stone-500 hover:text-red-500 hover:border-red-400 transition-all"
            >
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <AppInner user={user} />
    </div>
  )
}

