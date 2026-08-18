import { Droplet, Leaf, Sparkles, Container, Shirt } from 'lucide-react'

const INGREDIENTS = [
  { label: '500 ml de água', icon: Droplet },
  { label: '2 colheres de sopa de sal grosso', icon: Sparkles },
  { label: '1 colher de sopa de camomila seca ou 1 sachê', icon: Leaf },
  { label: '1 colher de chá de alecrim seco', icon: Leaf },
  { label: '1 toalha pequena de algodão', icon: Shirt },
  { label: '1 recipiente resistente ao calor', icon: Container },
]

export default function RecipeCard() {
  return (
    <div className="bg-white rounded-xl2 shadow-card p-6 md:p-8">
      <h3 className="text-lg md:text-xl font-display text-ink mb-5">Ingredientes</h3>
      <ul className="grid sm:grid-cols-2 gap-4">
        {INGREDIENTS.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-3 bg-sand-50 rounded-xl p-4">
            <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0 text-primary">
              <Icon size={20} />
            </span>
            <span className="text-ink text-base">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
