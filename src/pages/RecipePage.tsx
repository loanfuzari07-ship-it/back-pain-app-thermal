import { AlertTriangle } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import RecipeStep from '../components/RecipeStep'

const STEPS = [
  'Aqueça aproximadamente 500 ml de água até ficar quente, mas confortável ao toque.',
  'Adicione a camomila e o alecrim.',
  'Tampe e deixe em infusão por aproximadamente 5 minutos.',
  'Adicione o sal e misture.',
  'Mergulhe a toalha na preparação e retire o excesso de líquido.',
  'Aplique a compressa sobre a região desejada.',
  'Mantenha por aproximadamente 10 a 15 minutos.',
]

const CARE_ITEMS = [
  'A água deve estar quente, mas nunca em temperatura capaz de queimar a pele.',
  'Teste a temperatura antes de aplicar.',
  'Não aplique sobre feridas, irritações ou áreas lesionadas da pele.',
  'Interrompa caso sinta ardência ou desconforto incomum.',
  'Pessoas com redução importante da sensibilidade da pele devem ter cuidado especial com aplicações de calor.',
  'Este conteúdo é voltado a bem-estar e não substitui avaliação profissional quando houver sintomas persistentes ou importantes.',
]

export default function RecipePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Thermal Salt Recipe</h1>
        <p className="text-ink-soft mt-1">Prepare sua compressa térmica seguindo as orientações abaixo.</p>
      </div>

      <RecipeCard />

      <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
        <h3 className="text-lg md:text-xl font-display text-ink mb-5">Preparação</h3>
        <ol className="space-y-5">
          {STEPS.map((text, i) => (
            <RecipeStep key={i} number={i + 1} text={text} />
          ))}
        </ol>
        <p className="text-ink-soft text-sm mt-6 pl-14">
          Caso a toalha esfrie, ela pode ser novamente umedecida na preparação.
        </p>
      </div>

      <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
        <p className="text-sm font-semibold tracking-wide text-primary uppercase mb-4">
          Recomendação de uso
        </p>
        <p className="text-ink text-lg mb-4">
          Utilize a compressa <strong>1 a 2 vezes por dia</strong>, preferencialmente:
        </p>
        <ul className="text-ink-soft mb-6 space-y-1 list-disc pl-5">
          <li>antes da rotina de movimentos</li>
          <li>antes de dormir</li>
        </ul>

        <div className="flex items-center justify-center gap-3 sm:gap-6 flex-wrap bg-sand-50 rounded-xl p-5">
          {['Compressa', 'Movimentos', 'Descanso'].map((step, i, arr) => (
            <div key={step} className="flex items-center gap-3 sm:gap-6">
              <span className="bg-white border-2 border-primary text-primary font-semibold px-5 py-2.5 rounded-full">
                {step}
              </span>
              {i < arr.length - 1 && <span className="text-primary text-xl">→</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8 border-l-4 border-progress-hot">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="text-progress-hot" size={24} />
          <h3 className="text-lg font-display text-ink">Cuidados importantes</h3>
        </div>
        <ul className="space-y-2.5">
          {CARE_ITEMS.map((item) => (
            <li key={item} className="text-ink-soft flex gap-2">
              <span className="text-progress-hot mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
