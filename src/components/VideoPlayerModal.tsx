import { X, PlayCircle } from 'lucide-react'

interface Props {
  title: string
  videoUrl?: string
  onClose: () => void
  onComplete: () => void
}

export default function VideoPlayerModal({ title, videoUrl, onClose, onComplete }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl2 max-w-2xl w-full overflow-hidden shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-sand-200">
          <h3 className="font-display text-lg text-ink">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-sand-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="aspect-video bg-ink flex items-center justify-center">
          {videoUrl ? (
            <video src={videoUrl} controls className="w-full h-full" />
          ) : (
            <div className="text-white/80 flex flex-col items-center gap-3 px-6 text-center">
              <PlayCircle size={48} />
              <p>Vídeo sendo preparado.</p>
            </div>
          )}
        </div>

        <div className="p-5">
          <button
            onClick={onComplete}
            className="w-full min-h-[50px] rounded-xl bg-primary text-white font-semibold text-base hover:bg-primary-light transition-colors"
          >
            Concluir rotina
          </button>
        </div>
      </div>
    </div>
  )
}
