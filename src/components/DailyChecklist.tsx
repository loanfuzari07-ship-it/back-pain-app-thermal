import { Check, Droplets, Flame as FlameIcon, Activity, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import type { DailyChecklistState } from '../types'

interface Item {
  key: keyof DailyChecklistState
  label: string
  icon: ReactNode
}

const ITEMS: Item[] = [
  { key: 'compress', label: 'Fazer a compressa térmica', icon: <FlameIcon size={20} /> },
  { key: 'movement', label: 'Realizar rotina de movimentos', icon: <Activity size={20} /> },
  { key: 'water', label: 'Beber água durante o dia', icon: <Droplets size={20} /> },
  { key: 'challengeTask', label: 'Concluir tarefa do desafio', icon: <Target size={20} /> },
]

interface Props {
  state: DailyChecklistState
  onToggle: (key: keyof DailyChecklistState) => void
}

export default function DailyChecklist({ state, onToggle }: Props) {
  const doneCount = Object.values(state).filter(Boolean).length

  return (
    <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg md:text-xl font-display text-ink">Sua rotina de hoje</h3>
        <span className="text-sm text-ink-soft">{doneCount} de {ITEMS.length}</span>
      </div>

      {doneCount === 0 && (
        <p className="text-ink-soft mb-4">Nenhuma tarefa concluída ainda hoje. Comece pela sua compressa.</p>
      )}

      <ul className="space-y-3">
        {ITEMS.map((item) => {
          const checked = state[item.key]
          return (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => onToggle(item.key)}
                aria-pressed={checked}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left
                  ${checked ? 'bg-green-50 border-primary-light' : 'bg-sand-50 border-transparent hover:border-sand-200'}`}
              >
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition-all
                    ${checked ? 'bg-primary border-primary animate-pop' : 'bg-white border-ink-soft'}`}
                >
                  {checked && <Check size={18} className="text-white" />}
                </span>
                <span className={`flex items-center gap-2 text-ink-soft ${checked ? 'text-primary' : ''}`}>
                  {item.icon}
                </span>
                <span className={`text-base md:text-lg ${checked ? 'text-ink line-through opacity-70' : 'text-ink'}`}>
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
