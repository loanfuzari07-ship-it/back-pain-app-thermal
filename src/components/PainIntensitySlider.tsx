interface Props {
  value: number
  onChange: (value: number) => void
}

function labelFor(value: number): string {
  if (value <= 3) return 'Leve'
  if (value <= 6) return 'Moderado'
  if (value <= 8) return 'Intenso'
  return 'Muito intenso'
}

export default function PainIntensitySlider({ value, onChange }: Props) {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex flex-col items-center mb-6">
        <div
          className="w-24 h-24 rounded-full bg-white shadow-soft border-4 border-sand-100 flex items-center justify-center"
          style={{ borderColor: value <= 3 ? '#9CCB9C' : value <= 6 ? '#D9B15C' : '#E8834B' }}
        >
          <span className="text-4xl font-display font-semibold text-ink">{value}</span>
        </div>
        <p className="mt-3 text-lg font-semibold text-primary">{labelFor(value)}</p>
      </div>

      <input
        type="range"
        min={1}
        max={10}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="intensity-slider"
        aria-label="Intensidade do desconforto de 1 a 10"
      />

      <div className="flex justify-between mt-2 text-sm text-ink-soft">
        <span>1 — Leve</span>
        <span>10 — Muito intenso</span>
      </div>
    </div>
  )
}
