import { Minus, Plus } from 'lucide-react'

export default function QuantityStepper({ name, quantity, onChange }) {
  const button = 'grid size-8 place-items-center rounded-full hover:bg-card disabled:opacity-40'

  return (
    <div className="flex items-center gap-1 rounded-full border border-line-strong p-0.5">
      <button
        className={button}
        aria-label={`One less ${name}`}
        onClick={() => onChange(quantity - 1)}
      >
        <Minus size={16} />
      </button>
      <span className="w-6 text-center font-bold" aria-live="polite">
        {quantity}
      </span>
      <button
        className={button}
        aria-label={`One more ${name}`}
        disabled={quantity >= 20}
        onClick={() => onChange(quantity + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  )
}
