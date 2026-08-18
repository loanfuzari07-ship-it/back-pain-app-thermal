import { Home, ChefHat, Activity, Trophy, MoreHorizontal } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { TabKey } from '../App'

interface Props {
  active: TabKey
  onNavigate: (tab: TabKey) => void
}

const ITEMS: { key: TabKey; label: string; icon: LucideIcon }[] = [
  { key: 'inicio', label: 'Início', icon: Home },
  { key: 'receita', label: 'Receita', icon: ChefHat },
  { key: 'movimentos', label: 'Movimentos', icon: Activity },
  { key: 'desafio', label: 'Desafio', icon: Trophy },
  { key: 'mais', label: 'Mais', icon: MoreHorizontal },
]

export default function MobileBottomNav({ active, onNavigate }: Props) {
  const isMaisActive = active === 'bonus' || active === 'suporte' || active === 'perfil' || active === 'mais'

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-sand-200 flex justify-around items-stretch z-40"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {ITEMS.map(({ key, label, icon: Icon }) => {
        const isActive = key === 'mais' ? isMaisActive : active === key
        return (
          <button
            key={key}
            onClick={() => onNavigate(key)}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-2.5 min-h-[60px]"
          >
            <Icon size={22} />
            <span
              className={`text-xs ${isActive ? 'text-primary font-semibold' : 'text-ink-soft'}`}
            >
              {label}
            </span>
            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary absolute -mt-7" />}
          </button>
        )
      })}
    </nav>
  )
}
