import { PlayCircle } from 'lucide-react'

interface Props {
  duration: string
  tag: string
  description: string
  buttonLabel: string
  completed: boolean
  onPlay: () => void
}

export default function VideoRoutineCard({ duration, tag, description, buttonLabel, completed, onPlay }: Props) {
  return (
    <div className="bg-white rounded-xl2 shadow-card overflow-hidden flex flex-col">
      <div className="aspect-video bg-gradient-to-br from-primary to-primary-light flex flex-col items-center justify-center text-white gap-2 relative">
        <span className="absolute top-3 left-3 bg-white/90 text-primary text-xs font-semibold px-3 py-1 rounded-full">
          {tag}
        </span>
        {completed && (
          <span className="absolute top-3 right-3 bg-progress-hot text-white text-xs font-semibold px-3 py-1 rounded-full">
            Concluída hoje
          </span>
        )}
        <PlayCircle size={56} strokeWidth={1.5} />
        <p className="font-display text-2xl">{duration}</p>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-lg text-ink mb-1">Rotina de Movimentos</h3>
        <p className="text-ink-soft mb-6 flex-1">{description}</p>
        <button
          onClick={onPlay}
          className="min-h-[50px] rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors px-4"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  )
}
