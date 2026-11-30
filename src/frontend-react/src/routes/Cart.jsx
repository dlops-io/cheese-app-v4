import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Trash2 } from 'lucide-react'
import QuantityStepper from '../components/QuantityStepper'
import { placeOrder } from '../lib/api'
import { formatPrice, useCart } from '../lib/cart'
import { useGet } from '../lib/useGet'

export default function Cart() {
  const { data: products, error: loadError } = useGet('/api/shop/products')
  const cart = useCart()
  const navigate = useNavigate()
  const [placing, setPlacing] = useState(false)
  const [error, setError] = useState('')

  // The catalog gives names and prices; a cheese the shop no longer sells is left out
  const lines = (products ?? [])
    .filter((product) => cart.quantities[product.id])
    .map((product) => ({ product, quantity: cart.quantities[product.id] }))
  const subtotal = lines.reduce(
    (sum, { product, quantity }) => sum + product.price_cents * quantity,
    0,
  )

  async function checkout() {
    setPlacing(true)
    setError('')
    try {
      const order = await placeOrder(
        lines.map(({ product, quantity }) => ({ product_id: product.id, quantity })),
      )
      cart.clear()
      navigate('/order-placed', { state: { order } })
    } catch (e) {
      setError(e.message)
      setPlacing(false)
    }
  }

  if (products && lines.length === 0) {
    return (
      <div className="mx-auto mt-24 px-4 text-center">
        <h1 className="text-5xl font-bold">Your cart is empty</h1>
        <Link to="/shop" className="mt-4 inline-block font-bold text-cheese">
          Visit the cheese shop
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 md:px-6">
      <h1 className="text-5xl font-bold">Your cart</h1>
      {loadError && <p className="mt-8 text-danger">{loadError}</p>}

      <ul className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
        {lines.map(({ product, quantity }) => (
          <li key={product.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 p-4">
            <img
              src={`/images/animals/${product.milk}.svg`}
              alt=""
              className="size-14 flex-none rounded-xl bg-card object-contain p-1"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-lg font-bold">{product.name}</h3>
              <p className="text-sm text-muted">
                {formatPrice(product.price_cents)} · {product.weight}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <QuantityStepper
                name={product.name}
                quantity={quantity}
                onChange={(next) => cart.setQuantity(product.id, next)}
              />
              <p className="w-20 text-right font-bold">
                {formatPrice(product.price_cents * quantity)}
              </p>
              <button
                className="p-2 text-muted hover:text-danger"
                aria-label={`Remove ${product.name}`}
                onClick={() => cart.setQuantity(product.id, 0)}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-lg">
            Subtotal <span className="font-bold">{formatPrice(subtotal)}</span>
          </p>
          <p className="text-sm text-muted">Shipping is free on orders of $75 or more.</p>
        </div>
        <button
          className="rounded-full bg-cheese px-6 py-2.5 font-bold text-ink disabled:opacity-60"
          disabled={placing || lines.length === 0}
          onClick={checkout}
        >
          {placing ? 'Placing your order…' : 'Check out'}
        </button>
      </div>
      {error && <p className="mt-4 text-danger">{error}</p>}
      <Link to="/shop" className="mt-6 inline-block font-bold text-cheese">
        Keep shopping
      </Link>
    </div>
  )
}
