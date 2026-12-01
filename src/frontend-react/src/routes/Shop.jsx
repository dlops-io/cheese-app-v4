import { useState } from 'react'
import { Link } from 'react-router'
import { ShoppingCart } from 'lucide-react'
import QuantityStepper from '../components/QuantityStepper'
import { formatPrice, useCart } from '../lib/cart'
import { useGet } from '../lib/useGet'

const MILKS = [
  { value: '', label: 'All cheeses' },
  { value: 'cow', label: "Cow's milk" },
  { value: 'goat', label: "Goat's milk" },
  { value: 'sheep', label: "Sheep's milk" },
]

function ProductCard({ product }) {
  const cart = useCart()
  const quantity = cart.quantities[product.id] ?? 0

  return (
    <div className="flex flex-col rounded-2xl border border-line bg-panel p-4">
      <img
        src={`/images/animals/${product.milk}.svg`}
        alt={`${product.milk} milk`}
        className="h-28 w-full rounded-xl bg-card object-contain py-2"
      />
      <p className="mt-3 text-sm font-bold text-cheese">
        {product.origin} · {product.weight}
      </p>
      <h3 className="mt-0.5 text-xl font-bold">{product.name}</h3>
      <p className="mt-1 flex-1 text-muted">{product.description}</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="text-lg font-bold">{formatPrice(product.price_cents)}</p>
        {quantity === 0 ? (
          <button
            className="rounded-full bg-cheese px-4 py-1.5 font-bold text-ink"
            onClick={() => cart.add(product.id)}
          >
            Add to cart
          </button>
        ) : (
          <QuantityStepper
            name={product.name}
            quantity={quantity}
            onChange={(next) => cart.setQuantity(product.id, next)}
          />
        )}
      </div>
    </div>
  )
}

export default function Shop() {
  const { data: products, error } = useGet('/api/shop/products')
  const [milk, setMilk] = useState('')
  const cart = useCart()
  const shown = products?.filter((product) => !milk || product.milk === milk) ?? []

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-5xl font-bold">The Cheese Shop</h1>
          <p className="mt-2 max-w-xl text-lg text-muted">
            Cheeses from the cow, the goat and the sheep. A demo shop: nothing is charged or
            shipped.
          </p>
        </div>
        {cart.count > 0 && (
          <Link
            to="/cart"
            className="flex items-center gap-2 rounded-full bg-cheese px-4 py-2 font-bold text-ink"
          >
            <ShoppingCart size={18} />
            View cart ({cart.count})
          </Link>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {MILKS.map(({ value, label }) => (
          <button
            key={label}
            aria-pressed={milk === value}
            className={`rounded-full border px-3 py-1.5 text-sm ${
              milk === value
                ? 'border-cheese text-cheese'
                : 'border-line text-muted hover:text-cream'
            }`}
            onClick={() => setMilk(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {error && <p className="mt-8 text-danger">{error}</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
