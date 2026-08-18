interface Props {
  name: string
}

function getFirstName(name: string): string {
  if (!name) return ''
  return name.trim().split(' ')[0]
}

export function getFirstNameOf(name: string) {
  return getFirstName(name)
}

export default function UserGreeting({ name }: Props) {
  const firstName = getFirstName(name)
  const hour = new Date().getHours()
  const subtext =
    hour < 12
      ? 'Mais um dia cuidando da sua mobilidade.'
      : 'Continue avançando no seu ritmo.'

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-display text-ink">
        Olá, {firstName || 'tudo bem'} 👋
      </h1>
      <p className="text-ink-soft mt-1">{subtext}</p>
    </div>
  )
}
