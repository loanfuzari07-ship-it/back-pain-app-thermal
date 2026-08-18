import { Flame, CheckCircle2 } from 'lucide-react'

interface Props {
  daysCompleted: number
  totalDays: number
  streak: number
  tasksToday: number
  tasksTotal: number
}

export default function ProgressCard({ daysCompleted, totalDays, streak, tasksToday, tasksTotal }: Props) {
  const percent = Math.round((daysCompleted / totalDays) * 100)

  return (
    <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
      <p className="text-sm font-semibold tracking-wide text-primary uppercase mb-2">
        Progresso do desafio
      </p>
      <div className="flex items-end justify-between mb-3">
        <p className="text-xl md:text-2xl font-display text-ink">
          {daysCompleted} de {totalDays} dias concluídos
        </p>
        <p className="text-2xl font-display font-semibold text-primary">{percent}%</p>
      </div>

      <div className="w-full h-4 bg-sand-100 rounded-full overflow-hidden mb-6">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percent}%`,
            background: 'linear-gradient(90deg, #9CCB9C 0%, #D9B15C 60%, #E8834B 100%)',
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
          <div className="w-11 h-11 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
            <Flame className="text-progress-hot" size={22} />
          </div>
          <div>
            <p className="text-sm text-ink-soft">Sequência atual</p>
            <p className="text-lg font-semibold text-ink">{streak} dias</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
          <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="text-primary" size={22} />
          </div>
          <div>
            <p className="text-sm text-ink-soft">Tarefas concluídas hoje</p>
            <p className="text-lg font-semibold text-ink">{tasksToday} de {tasksTotal}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
