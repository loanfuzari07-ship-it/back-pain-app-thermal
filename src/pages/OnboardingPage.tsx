import { useState } from 'react'
import { ArrowRight, ArrowLeft, Sparkles } from 'lucide-react'
import BodyPainSelector from '../components/BodyPainSelector'
import PainIntensitySlider from '../components/PainIntensitySlider'
import type { PainRegion, UserProfile } from '../types'
import { getFirstNameOf } from '../components/UserGreeting'

interface Props {
  initialData: Partial<UserProfile>
  onComplete: (data: {
    name: string
    height: string
    weight: string
    painRegions: PainRegion[]
    painIntensity: number
  }) => void
}

const TOTAL_STEPS = 4

const REGION_LABELS: Record<PainRegion, string> = {
  cervical: 'Cervical',
  toracica: 'Torácica',
  lombar: 'Lombar',
}

export default function OnboardingPage({ initialData, onComplete }: Props) {
  const [step, setStep] = useState(1)
  const [name, setName] = useState(initialData.name ?? '')
  const [height, setHeight] = useState(initialData.height ?? '')
  const [weight, setWeight] = useState(initialData.weight ?? '')
  const [painRegions, setPainRegions] = useState<PainRegion[]>(initialData.painRegions ?? [])
  const [painIntensity, setPainIntensity] = useState(initialData.painIntensity ?? 5)

  function toggleRegion(region: PainRegion) {
    setPainRegions((prev) =>
      prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]
    )
  }

  function next() {
    setStep((s) => Math.min(TOTAL_STEPS, s + 1))
  }
  function back() {
    setStep((s) => Math.max(1, s - 1))
  }

  const step1Valid = name.trim().length > 0

  return (
    <div className="min-h-screen bg-sand-50 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl">
        {/* progress indicator */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-primary mb-2 text-center">
            Passo {step} de {TOTAL_STEPS}
          </p>
          <div className="w-full h-2.5 bg-sand-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl2 shadow-soft p-6 md:p-10 animate-fade-in-up">
          {step === 1 && (
            <>
              <h2 className="font-display text-2xl md:text-3xl text-ink mb-2">
                Vamos personalizar sua experiência
              </h2>
              <p className="text-ink-soft mb-8">
                Responda algumas perguntas rápidas para organizarmos sua rotina dentro do Thermal Salt Trick.
              </p>

              <div className="space-y-5">
                <div>
                  <label className="block text-base font-medium text-ink mb-2">
                    Como podemos chamar você?
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nome"
                    className="w-full min-h-[50px] px-4 rounded-xl border-2 border-sand-200 focus:border-primary text-base"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-base font-medium text-ink mb-2">Altura</label>
                    <div className="relative">
                      <input
                        type="number"
                        inputMode="numeric"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full min-h-[50px] pl-4 pr-12 rounded-xl border-2 border-sand-200 focus:border-primary text-base"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">cm</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-base font-medium text-ink mb-2">Peso</label>
                    <div className="relative">
                      <input
                        type="number"
                        inputMode="numeric"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full min-h-[50px] pl-4 pr-12 rounded-xl border-2 border-sand-200 focus:border-primary text-base"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-soft">kg</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={next}
                disabled={!step1Valid}
                className="mt-8 w-full min-h-[50px] rounded-xl bg-primary text-white font-semibold text-lg
                  flex items-center justify-center gap-2 hover:bg-primary-light transition-colors disabled:opacity-40"
              >
                Continuar <ArrowRight size={20} />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="font-display text-2xl md:text-3xl text-ink mb-2">
                Onde você sente mais desconforto?
              </h2>
              <p className="text-ink-soft mb-8">
                Selecione todas as regiões das costas que se aplicam a você.
              </p>

              <BodyPainSelector selected={painRegions} onToggle={toggleRegion} />

              <div className="flex gap-3 mt-8">
                <button
                  onClick={back}
                  className="min-h-[50px] px-6 rounded-xl border-2 border-sand-200 text-ink font-semibold flex items-center gap-2"
                >
                  <ArrowLeft size={20} /> Voltar
                </button>
                <button
                  onClick={next}
                  disabled={painRegions.length === 0}
                  className="flex-1 min-h-[50px] rounded-xl bg-primary text-white font-semibold text-lg
                    flex items-center justify-center gap-2 hover:bg-primary-light transition-colors disabled:opacity-40"
                >
                  Continuar <ArrowRight size={20} />
                </button>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="font-display text-2xl md:text-3xl text-ink mb-2 text-center">
                Qual é a intensidade do desconforto?
              </h2>

              <div className="my-8">
                <PainIntensitySlider value={painIntensity} onChange={setPainIntensity} />
              </div>

              <div className="flex justify-center gap-2 mb-8">
                {painRegions.map((r) => (
                  <span key={r} className="text-xs bg-sand-100 text-ink px-3 py-1 rounded-full">
                    {REGION_LABELS[r]}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={back}
                  className="min-h-[50px] px-6 rounded-xl border-2 border-sand-200 text-ink font-semibold flex items-center gap-2"
                >
                  <ArrowLeft size={20} /> Voltar
                </button>
                <button
                  onClick={next}
                  className="flex-1 min-h-[50px] rounded-xl bg-primary text-white font-semibold text-lg
                    flex items-center justify-center gap-2 hover:bg-primary-light transition-colors"
                >
                  Continuar <ArrowRight size={20} />
                </button>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <div className="text-center mb-6">
                <Sparkles className="mx-auto text-progress-hot mb-3" size={36} />
                <h2 className="font-display text-2xl md:text-3xl text-ink">
                  Tudo pronto, {getFirstNameOf(name)}!
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-sand-50 rounded-xl p-4">
                  <p className="text-sm text-ink-soft">Altura</p>
                  <p className="text-lg font-semibold text-ink">{height || '—'} cm</p>
                </div>
                <div className="bg-sand-50 rounded-xl p-4">
                  <p className="text-sm text-ink-soft">Peso</p>
                  <p className="text-lg font-semibold text-ink">{weight || '—'} kg</p>
                </div>
                <div className="bg-sand-50 rounded-xl p-4">
                  <p className="text-sm text-ink-soft">Regiões selecionadas</p>
                  <p className="text-lg font-semibold text-ink">
                    {painRegions.map((r) => REGION_LABELS[r]).join(', ') || '—'}
                  </p>
                </div>
                <div className="bg-sand-50 rounded-xl p-4">
                  <p className="text-sm text-ink-soft">Intensidade</p>
                  <p className="text-lg font-semibold text-ink">{painIntensity} / 10</p>
                </div>
              </div>

              <p className="text-ink-soft text-center mb-8">
                Preparamos sua área de acompanhamento. Você poderá começar pela compressa térmica
                e seguir gradualmente pelas rotinas de movimentos.
              </p>

              <button
                onClick={() => onComplete({ name, height, weight, painRegions, painIntensity })}
                className="w-full min-h-[50px] rounded-xl bg-primary text-white font-semibold text-lg
                  hover:bg-primary-light transition-colors"
              >
                Acessar meu protocolo
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
