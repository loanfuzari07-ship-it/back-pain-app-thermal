import { Sunrise, Moon, ListChecks } from 'lucide-react'
import BonusCard from '../components/BonusCard'

const WAKE_MOVEMENTS = [
  'Deitado, abrace levemente os joelhos junto ao peito e balance suavemente de um lado para o outro.',
  'Sentado na beira da cama, gire os ombros para trás lentamente, algumas vezes.',
  'De pé, incline o tronco levemente para os lados, sem forçar, respirando com calma.',
]

const SLEEP_TIPS = [
  { title: 'Posição confortável', text: 'Escolha uma posição que não force sua coluna, de lado ou de costas.' },
  { title: 'Apoio para a cabeça', text: 'Use um travesseiro que mantenha o pescoço alinhado com a coluna.' },
  { title: 'Travesseiro entre os joelhos', text: 'Ao dormir de lado, um travesseiro entre os joelhos ajuda a manter o alinhamento.' },
  { title: 'Travesseiro sob os joelhos', text: 'Ao dormir de costas, apoiar um travesseiro sob os joelhos reduz a tensão lombar.' },
  { title: 'Ambiente confortável', text: 'Prefira um ambiente tranquilo, com temperatura agradável.' },
  { title: 'Evite posições forçadas', text: 'Evite dormir de bruços ou em posições que causem desconforto.' },
]

const HABIT_CARDS = [
  'Hidratação',
  'Movimento durante o dia',
  'Pausas ao ficar sentado',
  'Sono',
  'Caminhadas leves',
  'Regularidade',
]

export default function BonusPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Seus bônus</h1>
        <p className="text-ink-soft mt-1">Conteúdos extras para complementar sua rotina.</p>
      </div>

      <BonusCard
        title="Rotina para Acordar sem Desconforto"
        description="Uma pequena sequência para começar o dia movimentando o corpo de forma gradual."
        icon={<Sunrise size={22} />}
      >
        <ul className="space-y-2">
          {WAKE_MOVEMENTS.map((m, i) => (
            <li key={i} className="flex gap-3 bg-sand-50 rounded-xl p-4">
              <span className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-primary flex-shrink-0 font-semibold text-sm">
                {i + 1}
              </span>
              <p className="text-ink-soft">{m}</p>
            </li>
          ))}
        </ul>
      </BonusCard>

      <BonusCard
        title="Ritual do Sono Perfeito"
        description="Pequenos ajustes na hora de dormir que fazem diferença para suas costas."
        icon={<Moon size={22} />}
      >
        <div className="grid sm:grid-cols-2 gap-3">
          {SLEEP_TIPS.map((tip) => (
            <div key={tip.title} className="bg-sand-50 rounded-xl p-4">
              <p className="font-medium text-ink mb-1">{tip.title}</p>
              <p className="text-ink-soft text-sm">{tip.text}</p>
            </div>
          ))}
        </div>
      </BonusCard>

      <BonusCard
        title="Guia de Hábitos para as Costas"
        description="Pequenos hábitos diários que sustentam sua evolução."
        icon={<ListChecks size={22} />}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {HABIT_CARDS.map((habit) => (
            <div key={habit} className="bg-sand-50 rounded-xl p-4 text-center">
              <p className="font-medium text-ink">{habit}</p>
            </div>
          ))}
        </div>
      </BonusCard>
    </div>
  )
}
