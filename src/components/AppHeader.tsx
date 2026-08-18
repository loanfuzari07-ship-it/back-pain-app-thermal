interface Props {
  title: string
}

/** Simple top bar shown on mobile where the sidebar is hidden. */
export default function AppHeader({ title }: Props) {
  return (
    <header className="md:hidden sticky top-0 z-30 bg-primary text-white px-5 py-4 flex items-center justify-between">
      <span className="font-display text-lg">{title}</span>
    </header>
  )
}
