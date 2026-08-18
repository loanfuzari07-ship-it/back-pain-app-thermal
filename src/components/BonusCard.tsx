import type { ReactNode } from 'react'

interface Props {
  title: string
  description: string
  icon: ReactNode
  children?: ReactNode
  actionLabel?: string
  onAction?: () => void
}

export default function BonusCard({ title, description, icon, children, actionLabel, onAction }: Props) {
  return (
    <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
      <div className="flex items-start gap-4 mb-4">
        <span className="w-12 h-12 rounded-full bg-sand-100 text-primary flex items-center justify-center flex-shrink-0">
          {icon}
        </span>
        <div>
          <h3 className="font-display text-lg md:text-xl text-ink">{title}</h3>
          <p className="text-ink-soft mt-1">{description}</p>
        </div>
      </div>

      {children && <div className="mb-4">{children}</div>}

      {actionLabel && (
        <button
          onClick={onAction}
          className="min-h-[50px] px-6 rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
