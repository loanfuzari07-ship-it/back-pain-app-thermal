import { Home, ChefHat, Activity, Trophy, Gift, LifeBuoy, LogOut } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TabKey } from '../App'

interface Props {
  active: TabKey
  onNavigate: (tab: TabKey) => void
  onLogout: () => void
  firstName: string
}

const NAV_ITEMS: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'inicio', label: 'Início', icon: Home },
  { key: 'receita', label: 'Receita', icon: ChefHat },
  { key: 'movimentos', label: 'Movimentos', icon: Activity },
  { key: 'desafio', label: 'Desafio', icon: Trophy },
  { key: 'bonus', label: 'Bônus', icon: Gift },
  { key: 'suporte', label: 'Suporte', icon: LifeBuoy },
]

export default function Sidebar({ active, onNavigate, onLogout, firstName }: Props) {
  return (
    <aside className="hidden md:flex flex-col w-64 flex-shrink-0 bg-primary text-white min-h-screen px-4 py-8">
      <div className="px-3 mb-10">
        <p className="font-display text-xl leading-tight">Thermal Salt Trick</p>
        <button
          onClick={() => onNavigate('perfil')}
          className="text-sm text-white/70 mt-1 hover:text-white transition-colors underline-offset-2 hover:underline"
        >
          Olá, {firstName || 'bem-vindo'} · Meu perfil
        </button>
      </div>

      <nav className="flex-1 space-y-1">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base transition-colors
              ${active === key ? 'bg-white text-primary font-semibold shadow-soft' : 'text-white/90 hover:bg-white/10'}`}
          >
            <Icon size={22} />
            {label}
          </button>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="mt-6 flex items-center gap-3 px-4 py-3 rounded-xl text-white/80 hover:bg-white/10 transition-colors"
      >
        <LogOut size={20} />
        Sair da conta
      </button>
    </aside>
  )
}
