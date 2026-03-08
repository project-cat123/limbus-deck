import { useEffect, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import Auth from './components/Auth'
import PrisonerGrid from './components/PrisonerGrid'
import DeckList from './components/DeckList'
import { useGameData } from './hooks/useGameData'

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-1 h-5 bg-amber-500 rounded-full flex-shrink-0" />
      <h2 className="font-orbitron text-xs tracking-[3px] uppercase text-amber-600 dark:text-amber-400">
        {children}
      </h2>
    </div>
  )
}

function AppInner({ user }: { user: User }) {
  const {
    decks, loading,
    isOwned, ownedByPrisoner, toggleOwned,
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
    <main className="max-w-[1600px] mx-auto px-4 py-6 space-y-10">
      {/* 보유 인격 */}
      <section>
        <SectionTitle>보유 인격 체크</SectionTitle>
        <PrisonerGrid isOwned={isOwned} toggleOwned={toggleOwned} />
      </section>

      {/* 덱 구성 */}
      <section>
        <SectionTitle>덱 구성</SectionTitle>
        <DeckList
          decks={decks}
          ownedByPrisoner={ownedByPrisoner}
          onAddDeck={addDeck}
          onRename={renameDeck}
          onRemove={removeDeck}
          onReorder={reorderDecks}
          onSlotChange={updateSlot}
        />
      </section>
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

  // Apply dark mode class to <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  // Auth session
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
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-stone-200 dark:border-stone-800 bg-white/90 dark:bg-[#0a0a0f]/90 backdrop-blur-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center gap-4">
          <h1 className="font-orbitron text-base font-black text-amber-600 dark:text-amber-400 tracking-widest uppercase flex-1">
            Limbus Deck
          </h1>

          {/* Theme toggle */}
          <button
            onClick={() => setDark(d => !d)}
            className="text-xs px-3 py-1.5 rounded-full border border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-amber-400 hover:text-amber-600 dark:hover:text-amber-400 transition-all"
          >
            {dark ? '☀️ 라이트' : '🌙 다크'}
          </button>

          {/* User info */}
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
