import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'

interface Props {
  onLogin: (email: string) => void
}

export default function LoginPage({ onLogin }: Props) {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)

  const isValid = /\S+@\S+\.\S+/.test(email)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (isValid) onLogin(email)
  }

  return (
    <div className="min-h-screen bg-sand-50 flex">
      {/* left panel - desktop only */}
      <div className="hidden md:flex md:w-1/2 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, #1F4D3D 0%, #3E7A5F 55%, #E8834B 130%)',
          }}
        />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <p className="font-display text-2xl">Thermal Salt Trick</p>

          <div className="max-w-md">
            <svg viewBox="0 0 200 200" className="w-40 h-40 mb-8 opacity-90" aria-hidden="true">
              <circle cx="100" cy="130" r="55" fill="rgba(255,255,255,0.15)" />
              <ellipse cx="100" cy="80" rx="60" ry="14" fill="rgba(255,255,255,0.25)" />
              <path d="M60 78 q40 -22 80 0 l-8 20 q-32 -16 -64 0 z" fill="rgba(255,255,255,0.6)" />
              <circle cx="130" cy="70" r="5" fill="#F5EFE2" />
              <circle cx="140" cy="60" r="4" fill="#F5EFE2" />
              <circle cx="122" cy="60" r="3.5" fill="#F5EFE2" />
              <rect x="86" y="120" width="28" height="55" rx="10" fill="rgba(255,255,255,0.5)" />
            </svg>
            <p className="font-display text-3xl leading-snug mb-3">
              Uma compressa quente, um ritual de sal e uma rotina simples para suas costas.
            </p>
            <p className="text-white/80">
              Prepare sua compressa térmica, siga sua sequência de movimentos e acompanhe seu progresso todos os dias.
            </p>
          </div>

          <p className="text-white/60 text-sm">Sua área de acompanhamento, no seu ritmo.</p>
        </div>
      </div>

      {/* right panel - login card */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <h1 className="font-display text-3xl md:text-4xl text-ink mb-2">Thermal Salt Trick</h1>
          <p className="text-ink-soft text-lg mb-8">
            Seu protocolo diário para cuidar das suas costas e recuperar sua rotina.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="email" className="block text-base font-medium text-ink mb-2">
              Seu e-mail
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              className={`w-full min-h-[50px] px-4 rounded-xl border-2 text-base bg-white
                focus:border-primary transition-colors
                ${touched && !isValid ? 'border-red-300' : 'border-sand-200'}`}
            />
            {touched && !isValid && (
              <p className="text-sm text-red-500 mt-2">Digite um e-mail válido para continuar.</p>
            )}
            <p className="text-sm text-ink-soft mt-3">
              Utilize o mesmo e-mail informado no momento da compra.
            </p>

            <button
              type="submit"
              className="mt-8 w-full min-h-[50px] rounded-xl bg-primary text-white font-semibold text-lg
                flex items-center justify-center gap-2 hover:bg-primary-light transition-colors"
            >
              Entrar
              <ArrowRight size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
