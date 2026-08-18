import type { PainRegion } from '../types'

interface Props {
  selected: PainRegion[]
  onToggle: (region: PainRegion) => void
  size?: 'sm' | 'lg'
}

const REGION_LABELS: Record<PainRegion, string> = {
  cervical: 'Cervical',
  toracica: 'Torácica',
  lombar: 'Lombar',
}

/**
 * Minimalist, non-clinical silhouette of a back, divided into three
 * clickable regions. Selected regions light up with a warm
 * green -> amber -> orange gradient and a soft glow.
 */
export default function BodyPainSelector({ selected, onToggle, size = 'lg' }: Props) {
  const isSelected = (r: PainRegion) => selected.includes(r)
  const fill = (r: PainRegion) => (isSelected(r) ? 'url(#regionGradient)' : '#EEE3CD')
  const stroke = (r: PainRegion) => (isSelected(r) ? '#1F4D3D' : '#D8CBAE')

  const width = size === 'lg' ? 220 : 140

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        width={width}
        viewBox="0 0 220 380"
        role="img"
        aria-label="Silhueta das costas com regiões selecionáveis"
      >
        <defs>
          <radialGradient id="regionGradient" cx="50%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#E8834B" />
            <stop offset="55%" stopColor="#D9B15C" />
            <stop offset="100%" stopColor="#9CCB9C" />
          </radialGradient>
          <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* head */}
        <ellipse cx="110" cy="35" rx="28" ry="30" fill="#F0E6D2" stroke="#D8CBAE" strokeWidth="2" />

        {/* body outline base (arms + torso silhouette), neutral */}
        <path
          d="M60 90 C60 70 80 60 110 60 C140 60 160 70 160 90
             L172 170 C176 210 172 250 165 285
             L158 340 C156 355 150 365 140 368
             L140 300 L130 368 C120 368 116 358 116 345
             L116 250 L104 250 L104 345 C104 358 100 368 90 368
             L80 368 L80 300 L62 365 C52 365 46 355 44 340
             L37 285 C30 250 26 210 30 170 Z"
          fill="#F5EFE2"
          stroke="#D8CBAE"
          strokeWidth="2"
        />

        {/* CERVICAL region */}
        <g
          role="button"
          tabIndex={0}
          aria-pressed={isSelected('cervical')}
          aria-label="Região cervical"
          style={{ cursor: 'pointer' }}
          onClick={() => onToggle('cervical')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle('cervical')}
          filter={isSelected('cervical') ? 'url(#softGlow)' : undefined}
        >
          <rect x="72" y="66" width="76" height="42" rx="18"
            fill={fill('cervical')} stroke={stroke('cervical')} strokeWidth="2.5"
            style={{ transition: 'all 0.3s ease' }}
          />
        </g>

        {/* TORACICA region */}
        <g
          role="button"
          tabIndex={0}
          aria-pressed={isSelected('toracica')}
          aria-label="Região torácica"
          style={{ cursor: 'pointer' }}
          onClick={() => onToggle('toracica')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle('toracica')}
          filter={isSelected('toracica') ? 'url(#softGlow)' : undefined}
        >
          <rect x="62" y="112" width="96" height="90" rx="24"
            fill={fill('toracica')} stroke={stroke('toracica')} strokeWidth="2.5"
            style={{ transition: 'all 0.3s ease' }}
          />
        </g>

        {/* LOMBAR region */}
        <g
          role="button"
          tabIndex={0}
          aria-pressed={isSelected('lombar')}
          aria-label="Região lombar"
          style={{ cursor: 'pointer' }}
          onClick={() => onToggle('lombar')}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onToggle('lombar')}
          filter={isSelected('lombar') ? 'url(#softGlow)' : undefined}
        >
          <rect x="66" y="208" width="88" height="70" rx="22"
            fill={fill('lombar')} stroke={stroke('lombar')} strokeWidth="2.5"
            style={{ transition: 'all 0.3s ease' }}
          />
        </g>
      </svg>

      <div className="flex gap-3 flex-wrap justify-center">
        {(Object.keys(REGION_LABELS) as PainRegion[]).map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => onToggle(region)}
            aria-pressed={isSelected(region)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl2 border-2 font-medium transition-all
              ${isSelected(region)
                ? 'bg-primary text-white border-primary shadow-soft'
                : 'bg-white text-ink border-sand-200 hover:border-primary-light'}`}
          >
            <span
              className={`w-5 h-5 rounded-md flex items-center justify-center border-2
                ${isSelected(region) ? 'bg-white border-white' : 'border-ink-soft'}`}
            >
              {isSelected(region) && <span className="w-2.5 h-2.5 rounded-sm bg-primary" />}
            </span>
            {REGION_LABELS[region]}
          </button>
        ))}
      </div>
    </div>
  )
}
