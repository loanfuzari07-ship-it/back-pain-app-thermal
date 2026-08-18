import { useState } from 'react'
import { Sunrise, Flame } from 'lucide-react'
import VideoRoutineCard from '../components/VideoRoutineCard'
import VideoPlayerModal from '../components/VideoPlayerModal'

// Placeholders — replace with real hosted video URLs.
const MOVEMENT_VIDEO_5_MIN_URL = ''
const MOVEMENT_VIDEO_15_MIN_URL = ''

interface Props {
  completedToday: { short: boolean; long: boolean }
  onCompleteRoutine: (which: 'short' | 'long') => void
}

export default function MovementsPage({ completedToday, onCompleteRoutine }: Props) {
  const [openVideo, setOpenVideo] = useState<null | 'short' | 'long'>(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Sequência de Movimentos</h1>
      </div>

      <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase mb-3">Orientações</p>
        <p className="text-ink text-base md:text-lg mb-3">
          Comece no seu ritmo. Nos primeiros dias, recomendamos iniciar pela rotina de 5 minutos.
          Conforme os movimentos se tornarem mais confortáveis e naturais, você poderá evoluir para
          a rotina completa de 15 minutos.
        </p>
        <p className="text-ink-soft">Para criar consistência, procure realizar sua rotina todos os dias.</p>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
            <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary flex-shrink-0">
              <Sunrise size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Melhor momento</p>
              <p className="text-ink-soft text-sm">Preferencialmente pela manhã, após acordar.</p>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
            <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-primary flex-shrink-0">
              <Flame size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">Antes de começar</p>
              <p className="text-ink-soft text-sm">Sempre que possível, realize primeiro sua compressa térmica.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <VideoRoutineCard
          duration="5 minutos"
          tag="Comece aqui"
          description="Uma sequência rápida e leve para iniciar sua rotina."
          buttonLabel="Assistir rotina"
          completed={completedToday.short}
          onPlay={() => setOpenVideo('short')}
        />
        <VideoRoutineCard
          duration="15 minutos"
          tag="Rotina completa"
          description="Para quem já está adaptado à sequência inicial e deseja avançar."
          buttonLabel="Assistir rotina completa"
          completed={completedToday.long}
          onPlay={() => setOpenVideo('long')}
        />
      </div>

      {openVideo && (
        <VideoPlayerModal
          title={openVideo === 'short' ? 'Rotina de Movimentos — 5 minutos' : 'Rotina de Movimentos — 15 minutos'}
          videoUrl={openVideo === 'short' ? MOVEMENT_VIDEO_5_MIN_URL : MOVEMENT_VIDEO_15_MIN_URL}
          onClose={() => setOpenVideo(null)}
          onComplete={() => {
            onCompleteRoutine(openVideo)
            setOpenVideo(null)
          }}
        />
      )}
    </div>
  )
}
