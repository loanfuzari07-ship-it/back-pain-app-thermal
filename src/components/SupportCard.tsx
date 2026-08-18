import { Mail } from 'lucide-react'

export default function SupportCard() {
  const email = 'lanovdigital@gmail.com'
  return (
    <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8 text-center max-w-lg mx-auto">
      <div className="w-16 h-16 rounded-full bg-sand-100 text-primary flex items-center justify-center mx-auto mb-4">
        <Mail size={28} />
      </div>
      <h3 className="font-display text-lg md:text-xl text-ink mb-1">Suporte por e-mail</h3>
      <p className="text-primary font-medium mb-6">{email}</p>
      <a
        href={`mailto:${email}`}
        className="inline-flex min-h-[50px] items-center justify-center px-8 rounded-xl bg-primary text-white font-semibold hover:bg-primary-light transition-colors w-full sm:w-auto"
      >
        Enviar e-mail
      </a>
      <p className="text-ink-soft mt-4 text-sm">Responderemos assim que possível.</p>
    </div>
  )
}
