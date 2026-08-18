import { useEffect, useState } from 'react'
import Sidebar from './components/Sidebar'
import MobileBottomNav from './components/MobileBottomNav'
import AppHeader from './components/AppHeader'
import LoginPage from './pages/LoginPage'
import OnboardingPage from './pages/OnboardingPage'
import DashboardHome from './pages/DashboardHome'
import RecipePage from './pages/RecipePage'
import MovementsPage from './pages/MovementsPage'
import ChallengePage from './pages/ChallengePage'
import BonusPage from './pages/BonusPage'
import SupportPage from './pages/SupportPage'
import ProfilePage from './pages/ProfilePage'
import MorePage from './pages/MorePage'
import { getFirstNameOf } from './components/UserGreeting'
import {
  checkSession,
  ensureUserRecord,
  saveUserProfile,
  saveSession,
  logout as logoutStorage,
  saveChallengeProgress,
  getDailyChecklist,
  saveDailyChecklist,
  getStreak,
  registerStreakCompletion,
  normalizeEmail,
} from './services/storageService'
import type { ChallengeProgress, DailyChecklistState, PainRegion, UserProfile } from './types'

export type TabKey =
  | 'inicio'
  | 'receita'
  | 'movimentos'
  | 'desafio'
  | 'bonus'
  | 'suporte'
  | 'perfil'
  | 'mais'

type ViewState = 'loading' | 'login' | 'onboarding' | 'dashboard'

const TAB_TITLES: Record<TabKey, string> = {
  inicio: 'Início',
  receita: 'Thermal Salt Recipe',
  movimentos: 'Movimentos',
  desafio: 'Desafio 7 dias',
  bonus: 'Bônus',
  suporte: 'Suporte',
  perfil: 'Meu perfil',
  mais: 'Mais',
}

export default function App() {
  const [view, setView] = useState<ViewState>('loading')
  const [email, setEmail] = useState<string>('')
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [tab, setTab] = useState<TabKey>('inicio')

  const [checklist, setChecklist] = useState<DailyChecklistState>({
    compress: false,
    movement: false,
    water: false,
    challengeTask: false,
  })
  const [challenge, setChallenge] = useState<ChallengeProgress>({})
  const [streak, setStreak] = useState(0)
  const [videoCompletedToday, setVideoCompletedToday] = useState({ short: false, long: false })

  // boot: check for an existing, non-expired session
  useEffect(() => {
    const session = checkSession()
    if (session) {
      loadUser(session.email)
    } else {
      setView('login')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function loadUser(rawEmail: string) {
    const normalized = normalizeEmail(rawEmail)
    const record = ensureUserRecord(normalized)
    setEmail(normalized)
    setProfile(record.profile)
    setChallenge(record.challenge)
    setChecklist(getDailyChecklist(normalized))
    setStreak(getStreak(normalized).count)
    setView(record.profile.onboardingCompleted ? 'dashboard' : 'onboarding')
    setTab('inicio')
  }

  function handleLogin(rawEmail: string) {
    saveSession(rawEmail)
    loadUser(rawEmail)
  }

  function handleOnboardingComplete(data: {
    name: string
    height: string
    weight: string
    painRegions: PainRegion[]
    painIntensity: number
  }) {
    const updated = saveUserProfile(email, { ...data, onboardingCompleted: true })
    setProfile(updated)
    setView('dashboard')
  }

  function persistChecklist(next: DailyChecklistState) {
    saveDailyChecklist(email, next)
    const allDone = Object.values(next).every(Boolean)
    if (allDone) {
      const s = registerStreakCompletion(email)
      setStreak(s.count)
    }
  }

  function handleToggleChecklist(key: keyof DailyChecklistState) {
    setChecklist((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      persistChecklist(next)
      return next
    })
  }

  function handleCompleteRoutine(which: 'short' | 'long') {
    setVideoCompletedToday((prev) => ({ ...prev, [which]: true }))
    // completing either routine satisfies today's "movement" checklist item
    setChecklist((prev) => {
      if (prev.movement) return prev
      const next = { ...prev, movement: true }
      persistChecklist(next)
      return next
    })
  }

  function handleToggleChallengeTask(dayId: string, taskIndex: number, totalTasks: number) {
    setChallenge((prev) => {
      const day = prev[dayId] ?? { completed: false, tasks: [] }
      const tasks = [...day.tasks]
      tasks[taskIndex] = !tasks[taskIndex]
      const completed = tasks.filter(Boolean).length === totalTasks && totalTasks > 0
      const next = { ...prev, [dayId]: { ...day, tasks, completed } }
      saveChallengeProgress(email, next)
      return next
    })
  }

  function handleSetFeeling(dayId: string, feeling: string) {
    setChallenge((prev) => {
      const day = prev[dayId] ?? { completed: false, tasks: [] }
      const next = { ...prev, [dayId]: { ...day, feeling } }
      saveChallengeProgress(email, next)
      return next
    })
  }

  function handleSaveProfile(updates: Partial<UserProfile>) {
    const updated = saveUserProfile(email, updates)
    setProfile(updated)
  }

  function handleLogout() {
    logoutStorage()
    setEmail('')
    setProfile(null)
    setView('login')
  }

  function handleNavigate(next: TabKey) {
    setTab(next)
  }

  if (view === 'loading') {
    return <div className="min-h-screen bg-sand-50" />
  }

  if (view === 'login') {
    return <LoginPage onLogin={handleLogin} />
  }

  if (view === 'onboarding') {
    return <OnboardingPage initialData={profile ?? {}} onComplete={handleOnboardingComplete} />
  }

  if (!profile) return null

  const firstName = getFirstNameOf(profile.name)

  return (
    <div className="min-h-screen bg-sand-50 flex">
      <Sidebar active={tab} onNavigate={handleNavigate} onLogout={handleLogout} firstName={firstName} />

      <div className="flex-1 flex flex-col min-w-0">
        <AppHeader title={TAB_TITLES[tab]} />

        <main className="flex-1 px-4 md:px-10 py-6 md:py-10 pb-24 md:pb-10 max-w-4xl w-full mx-auto">
          {tab === 'inicio' && (
            <DashboardHome
              name={profile.name}
              checklist={checklist}
              onToggleChecklist={handleToggleChecklist}
              challenge={challenge}
              streak={streak}
              onNavigate={handleNavigate}
            />
          )}
          {tab === 'receita' && <RecipePage />}
          {tab === 'movimentos' && (
            <MovementsPage completedToday={videoCompletedToday} onCompleteRoutine={handleCompleteRoutine} />
          )}
          {tab === 'desafio' && (
            <ChallengePage
              challenge={challenge}
              onToggleTask={handleToggleChallengeTask}
              onSetFeeling={handleSetFeeling}
            />
          )}
          {tab === 'bonus' && <BonusPage />}
          {tab === 'suporte' && <SupportPage />}
          {tab === 'perfil' && (
            <ProfilePage profile={profile} onSave={handleSaveProfile} onLogout={handleLogout} />
          )}
          {tab === 'mais' && <MorePage onNavigate={handleNavigate} onLogout={handleLogout} />}
        </main>
      </div>

      <MobileBottomNav active={tab} onNavigate={handleNavigate} />
    </div>
  )
}
