import SupportCard from '../components/SupportCard'

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl md:text-3xl text-ink">Estamos aqui para ajudar</h1>
        <p className="text-ink-soft mt-1">
          Se você tiver qualquer dúvida sobre o acesso ao material ou utilização da plataforma,
          entre em contato com nossa equipe.
        </p>
      </div>
      <SupportCard />
    </div>
  )
}
