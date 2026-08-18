interface Props {
  number: number
  text: string
}

export default function RecipeStep({ number, text }: Props) {
  return (
    <li className="flex gap-4 items-start">
      <span className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-white font-display flex items-center justify-center text-lg">
        {number}
      </span>
      <p className="text-ink text-base md:text-lg pt-1.5">{text}</p>
    </li>
  )
}
