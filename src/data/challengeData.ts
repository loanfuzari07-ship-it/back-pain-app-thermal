export interface ChallengeDayConfig {
  id: string // day1..day7
  number: number
  title: string
  tasks: string[]
  message?: string
  celebratory?: boolean
}

export const CHALLENGE_DAYS: ChallengeDayConfig[] = [
  {
    id: 'day1',
    number: 1,
    title: 'Começando com calma',
    tasks: [
      'Prepare sua compressa térmica',
      'Utilize a compressa por 10 a 15 minutos',
      'Faça a rotina de movimentos de 5 minutos',
      'Distribua aproximadamente 6 a 8 copos de água ao longo do dia',
      'Faça uma caminhada leve, se estiver confortável',
    ],
    message: 'O objetivo de hoje não é fazer muito. É simplesmente começar.',
  },
  {
    id: 'day2',
    number: 2,
    title: 'Criando consistência',
    tasks: [
      'Faça a compressa pela manhã',
      'Complete a rotina de 5 minutos',
      'Faça pequenas pausas caso permaneça muito tempo sentado',
      'Inclua uma fruta e uma porção de vegetais nas refeições do dia',
      'Beba água regularmente',
    ],
    message: 'Pequenas ações repetidas são mais importantes do que tentar fazer tudo de uma vez.',
  },
  {
    id: 'day3',
    number: 3,
    title: 'Movimente-se mais',
    tasks: [
      'Faça sua compressa térmica',
      'Realize a rotina de 5 minutos',
      'Caminhe por alguns minutos durante o dia, dentro do seu conforto',
      'Evite permanecer muitas horas seguidas na mesma posição',
      'Mantenha sua hidratação',
    ],
  },
  {
    id: 'day4',
    number: 4,
    title: 'Preparando a evolução',
    tasks: [
      'Compressa térmica',
      'Rotina de 5 minutos',
      'Se estiver confortável, conheça os primeiros minutos da rotina de 15 minutos',
      'Inclua uma fonte de proteína em suas principais refeições',
      'Faça pausas de movimento durante o dia',
    ],
    message: 'Seu progresso deve acontecer no seu ritmo.',
  },
  {
    id: 'day5',
    number: 5,
    title: 'Sua rotina está ganhando forma',
    tasks: [
      'Faça a compressa',
      'Realize sua rotina',
      'Experimente avançar na rotina de 15 minutos se estiver confortável',
      'Beba água regularmente',
      'Faça pelo menos 3 pequenas pausas para movimentar o corpo durante o dia',
    ],
  },
  {
    id: 'day6',
    number: 6,
    title: 'Mais consciência corporal',
    tasks: [
      'Faça sua compressa',
      'Complete sua rotina escolhida',
      'Observe como seu corpo se sente antes e depois',
      'Evite permanecer longos períodos na mesma posição',
      'Faça uma rotina relaxante antes de dormir',
    ],
  },
  {
    id: 'day7',
    number: 7,
    title: 'Você chegou até aqui!',
    tasks: [
      'Compressa térmica',
      'Complete a rotina que melhor se adapta a você',
      'Mantenha sua hidratação',
      'Faça uma caminhada leve se estiver confortável',
      'Registre como você se sente hoje',
    ],
    celebratory: true,
  },
]

export const FEELING_OPTIONS = [
  'Muito melhor',
  'Melhor',
  'Um pouco melhor',
  'Igual',
  'Ainda estou me adaptando',
]
