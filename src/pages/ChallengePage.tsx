import { useEffect, useState } from 'react'
import ChallengeDayCard from '../components/ChallengeDayCard'
import { CHALLENGE_DAYS, FEELING_OPTIONS } from '../data/challengeData'
import type { ChallengeProgress } from '../types'

interface Props {
  challenge: ChallengeProgress
  onToggleTask: (dayId: string, taskIndex: number, totalTasks: number) => void
  onSetFeeling: (dayId: string, feeling: string) => void
}

export default function ChallengePage({ challenge, onToggleTask, onSetFeeling }: Props) {
  const firstIncompleteId =
    CHALLENGE_DAYS.find((d) => !challenge[d.id]?.completed)?.id ?? 'day7'

  const [confetti, setConfetti] = useState(false)
  const day7Completed = challenge['day7']?.completed

  useEffect(() => {
    if (day7Completed) {
      setConfetti(true)
      const t = setTimeout(() => setConfetti(false), 2500)
      return () => clearTimeout(t)
    }
  }, [day7Completed])

  const totalCompletedDays = CHALLENGE_DAYS.filter((d) => challenge[d.id]?.completed).length

  return (
    <div className="space-y-6 relative">
      {confetti && <ConfettiBurst />}

      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Desafio 7 dias</h1>
        <p className="text-ink-soft mt-1">7 dias para criar uma nova rotina</p>
      </div>

      {totalCompletedDays === 7 && (
        <div className="bg-primary text-white rounded-xl2 p-6 md:p-8 text-center animate-fade-in-up">
          <p className="text-3xl mb-2">🏆</p>
          <p className="font-display text-xl mb-1">Desafio concluído</p>
          <p className="text-white/85">Parabéns! Você completou seus primeiros 7 dias.</p>
        </div>
      )}

      <div className="space-y-4">
        {CHALLENGE_DAYS.map((day) => {
          const state = challenge[day.id] ?? { completed: false, tasks: [] }
          return (
            <ChallengeDayCard
              key={day.id}
              config={day}
              tasksState={state.tasks}
              isRecommended={day.id === firstIncompleteId}
              onToggleTask={(taskIdx) => onToggleTask(day.id, taskIdx, day.tasks.length)}
              feelingSlot={
                day.celebratory ? (
                  <div className="mt-4 bg-sand-50 rounded-xl p-4">
                    <p className="font-medium text-ink mb-3">
                      Como você se sente após completar os 7 dias?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {FEELING_OPTIONS.map((option) => (
                        <button
                          key={option}
                          onClick={() => onSetFeeling(day.id, option)}
                          className={`px-4 py-2.5 rounded-full border-2 text-sm font-medium transition-colors
                            ${state.feeling === option
                              ? 'bg-primary text-white border-primary'
                              : 'bg-white text-ink border-sand-200 hover:border-primary-light'}`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : undefined
              }
            />
          )
        })}
      </div>
    </div>
  )
}

function ConfettiBurst() {
  const pieces = Array.from({ length: 24 })
  const colors = ['#1F4D3D', '#9CCB9C', '#D9B15C', '#E8834B']
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((_, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: '-5%',
            width: 8,
            height: 14,
            background: colors[i % colors.length],
            borderRadius: 2,
            animation: `confettiFall ${1.8 + Math.random() * 1.2}s ease-in forwards`,
            animationDelay: `${Math.random() * 0.4}s`,
          }}
        />
      ))}
    </div>
  )
}
