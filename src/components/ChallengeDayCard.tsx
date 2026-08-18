import { Check, ChevronDown, Trophy } from 'lucide-react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import type { ChallengeDayConfig } from '../data/challengeData'

interface Props {
  config: ChallengeDayConfig
  tasksState: boolean[]
  isRecommended: boolean
  onToggleTask: (taskIndex: number) => void
  feelingSlot?: ReactNode
}

export default function ChallengeDayCard({ config, tasksState, isRecommended, onToggleTask, feelingSlot }: Props) {
  const [open, setOpen] = useState(isRecommended)
  const completedCount = tasksState.filter(Boolean).length
  const allDone = completedCount === config.tasks.length

  return (
    <div
      className={`bg-white rounded-xl2 shadow-card overflow-hidden border-2 transition-colors
        ${allDone ? 'border-primary-light' : isRecommended ? 'border-progress-hot' : 'border-transparent'}`}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <div className="flex items-center gap-4">
          <span
            className={`w-11 h-11 rounded-full flex items-center justify-center font-display text-lg flex-shrink-0
              ${allDone ? 'bg-primary text-white' : 'bg-sand-100 text-ink'}`}
          >
            {allDone ? <Check size={22} /> : config.number}
          </span>
          <div>
            <p className="text-sm text-ink-soft">Dia {config.number}</p>
            <p className="font-display text-base md:text-lg text-ink">
              {config.title}
              {config.celebratory && ' 🏆'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {isRecommended && !allDone && (
            <span className="hidden sm:inline text-xs font-semibold text-progress-hot bg-orange-50 px-3 py-1 rounded-full">
              Recomendado
            </span>
          )}
          <span className="text-sm text-ink-soft">{completedCount}/{config.tasks.length}</span>
          <ChevronDown size={20} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 animate-fade-in-up">
          {config.message && (
            <p className="text-ink-soft italic mb-4 pl-1">{config.message}</p>
          )}
          <ul className="space-y-2 mb-2">
            {config.tasks.map((task, idx) => {
              const checked = !!tasksState[idx]
              return (
                <li key={idx}>
                  <button
                    onClick={() => onToggleTask(idx)}
                    aria-pressed={checked}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all
                      ${checked ? 'bg-green-50 border-primary-light' : 'bg-sand-50 border-transparent hover:border-sand-200'}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 border-2
                        ${checked ? 'bg-primary border-primary animate-pop' : 'bg-white border-ink-soft'}`}
                    >
                      {checked && <Check size={16} className="text-white" />}
                    </span>
                    <span className={checked ? 'text-ink line-through opacity-70' : 'text-ink'}>{task}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          {feelingSlot}

          {allDone && config.celebratory && (
            <div className="mt-5 bg-primary text-white rounded-xl p-5 flex items-center gap-3">
              <Trophy size={28} />
              <p className="font-display text-lg">Desafio concluído</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
