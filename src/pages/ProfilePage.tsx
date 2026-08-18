import { useState } from 'react'
import { LogOut } from 'lucide-react'
import BodyPainSelector from '../components/BodyPainSelector'
import type { PainRegion, UserProfile } from '../types'

interface Props {
  profile: UserProfile
  onSave: (updates: Partial<UserProfile>) => void
  onLogout: () => void
}

const REGION_LABELS: Record<PainRegion, string> = {
  cervical: 'Cervical',
  toracica: 'Torácica',
  lombar: 'Lombar',
}

export default function ProfilePage({ profile, onSave, onLogout }: Props) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile.name)
  const [height, setHeight] = useState(profile.height)
  const [weight, setWeight] = useState(profile.weight)
  const [regions, setRegions] = useState<PainRegion[]>(profile.painRegions)

  function toggleRegion(region: PainRegion) {
    setRegions((prev) => (prev.includes(region) ? prev.filter((r) => r !== region) : [...prev, region]))
  }

  function save() {
    onSave({ name, height, weight, painRegions: regions })
    setEditing(false)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Meu perfil</h1>
      </div>

      <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8 space-y-6">
        {!editing ? (
          <>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoRow label="Nome" value={profile.name} />
              <InfoRow label="E-mail" value={profile.email} />
              <InfoRow label="Altura" value={profile.height ? `${profile.height} cm` : '—'} />
              <InfoRow label="Peso" value={profile.weight ? `${profile.weight} kg` : '—'} />
              <InfoRow
                label="Regiões selecionadas"
                value={profile.painRegions.map((r) => REGION_LABELS[r]).join(', ') || '—'}
              />
              <InfoRow label="Intensidade inicial" value={`${profile.painIntensity} / 10`} />
            </div>
            <button
              onClick={() => setEditing(true)}
              className="min-h-[50px] px-6 rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors"
            >
              Editar informações
            </button>
          </>
        ) : (
          <>
            <div>
              <label className="block text-base font-medium text-ink mb-2">Nome</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full min-h-[50px] px-4 rounded-xl border-2 border-sand-200 focus:border-primary"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-medium text-ink mb-2">Altura (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full min-h-[50px] px-4 rounded-xl border-2 border-sand-200 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-base font-medium text-ink mb-2">Peso (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full min-h-[50px] px-4 rounded-xl border-2 border-sand-200 focus:border-primary"
                />
              </div>
            </div>
            <div>
              <label className="block text-base font-medium text-ink mb-3">Regiões</label>
              <BodyPainSelector selected={regions} onToggle={toggleRegion} size="sm" />
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setEditing(false)}
                className="min-h-[50px] px-6 rounded-xl border-2 border-sand-200 text-ink font-semibold"
              >
                Cancelar
              </button>
              <button
                onClick={save}
                className="flex-1 min-h-[50px] rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors"
              >
                Salvar alterações
              </button>
            </div>
          </>
        )}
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

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-sand-50 rounded-xl p-4">
      <p className="text-sm text-ink-soft">{label}</p>
      <p className="text-base font-medium text-ink">{value}</p>
    </div>
  )
}
