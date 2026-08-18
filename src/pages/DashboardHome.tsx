import { ChefHat, Activity, Trophy, Gift, ArrowRight } from 'lucide-react'
import UserGreeting from '../components/UserGreeting'
import ProgressCard from '../components/ProgressCard'
import DailyChecklist from '../components/DailyChecklist'
import type { DailyChecklistState, ChallengeProgress } from '../types'
import type { TabKey } from '../App'

interface Props {
  name: string
  checklist: DailyChecklistState
  onToggleChecklist: (key: keyof DailyChecklistState) => void
  challenge: ChallengeProgress
  streak: number
  onNavigate: (tab: TabKey) => void
}

export default function DashboardHome({ name, checklist, onToggleChecklist, challenge, streak, onNavigate }: Props) {
  const days = Object.values(challenge)
  const daysCompleted = days.filter((d) => d.completed).length
  const tasksToday = Object.values(checklist).filter(Boolean).length

  const shortcuts = [
    { icon: <ChefHat size={22} />, title: 'Preparar minha compressa', target: 'receita' as TabKey },
    { icon: <Activity size={22} />, title: 'Fazer minha rotina', target: 'movimentos' as TabKey },
    { icon: <Trophy size={22} />, title: 'Continuar desafio', target: 'desafio' as TabKey },
    { icon: <Gift size={22} />, title: 'Meus bônus', target: 'bonus' as TabKey },
  ]

  return (
    <div className="space-y-6">
      <UserGreeting name={name} />

      <ProgressCard
        daysCompleted={daysCompleted}
        totalDays={7}
        streak={streak}
        tasksToday={tasksToday}
        tasksTotal={4}
      />

      <DailyChecklist state={checklist} onToggle={onToggleChecklist} />

      <div>
        <h3 className="font-display text-lg text-ink mb-4">Atalhos rápidos</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {shortcuts.map((s) => (
            <button
              key={s.title}
              onClick={() => onNavigate(s.target)}
              className="bg-white rounded-xl2 shadow-card p-5 flex items-center gap-4 text-left hover:shadow-soft transition-shadow"
            >
              <span className="w-11 h-11 rounded-full bg-sand-100 text-primary flex items-center justify-center flex-shrink-0">
                {s.icon}
              </span>
              <span className="flex-1 text-base font-medium text-ink">{s.title}</span>
              <ArrowRight size={18} className="text-ink-soft flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
