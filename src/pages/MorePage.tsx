import { Gift, LifeBuoy, UserRound, LogOut, ChevronRight } from 'lucide-react'
import type { TabKey } from '../App'

interface Props {
  onNavigate: (tab: TabKey) => void
  onLogout: () => void
}

export default function MorePage({ onNavigate, onLogout }: Props) {
  const items: { key: TabKey; label: string; icon: JSX.Element }[] = [
    { key: 'bonus', label: 'Bônus', icon: <Gift size={22} /> },
    { key: 'suporte', label: 'Suporte', icon: <LifeBuoy size={22} /> },
    { key: 'perfil', label: 'Meu perfil', icon: <UserRound size={22} /> },
  ]

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl md:text-3xl text-ink">Mais</h1>

      <div className="bg-white rounded-xl2 shadow-card divide-y divide-sand-100 overflow-hidden">
        {items.map((item) => (
          <button
            key={item.key}
            onClick={() => onNavigate(item.key)}
            className="w-full flex items-center gap-4 p-5 text-left hover:bg-sand-50 transition-colors"
          >
            <span className="w-10 h-10 rounded-full bg-sand-100 text-primary flex items-center justify-center flex-shrink-0">
              {item.icon}
            </span>
            <span className="flex-1 text-base font-medium text-ink">{item.label}</span>
            <ChevronRight size={20} className="text-ink-soft" />
          </button>
        ))}
      </div>

      <button
        onClick={onLogout}
        className="w-full min-h-[50px] rounded-xl border-2 border-sand-200 text-ink font-semibold flex items-center justify-center gap-2 hover:border-red-300 hover:text-red-500 transition-colors"
      >
        <LogOut size={20} /> Sair da conta
      </button>
    </div>
  )
}
