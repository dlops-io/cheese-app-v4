import { Link, Navigate, useLocation } from 'react-router'
import { CircleCheck } from 'lucide-react'
import { formatPrice } from '../lib/cart'

export default function OrderPlaced() {
  const order = useLocation().state?.order
  if (!order) {
    return <Navigate to="/shop" replace />
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 md:px-6">
      <CircleCheck size={48} className="text-cheese" />
      <h1 className="mt-3 text-5xl font-bold">Order placed</h1>
      <p className="mt-2 text-lg text-muted">
        Order <span className="font-bold text-cream">{order.order_id}</span>.{' '}
        {order.message.replace('Order placed. ', '')}
      </p>

      <div className="mt-8 rounded-2xl border border-line bg-panel p-5">
        <ul className="divide-y divide-line">
          {order.items.map((line) => (
            <li key={line.product_id} className="flex justify-between gap-4 py-2">
              <span>
                {line.quantity} × {line.name}
              </span>
              <span className="font-bold">{formatPrice(line.line_cents)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 grid grid-cols-[1fr_auto] gap-y-1 border-t border-line-strong pt-3">
          <dt className="text-muted">Subtotal</dt>
          <dd className="text-right">{formatPrice(order.subtotal_cents)}</dd>
          <dt className="text-muted">Shipping</dt>
          <dd className="text-right">
            {order.shipping_cents ? formatPrice(order.shipping_cents) : 'Free'}
          </dd>
          <dt className="font-bold">Total</dt>
          <dd className="text-right text-lg font-bold">{formatPrice(order.total_cents)}</dd>
        </dl>
      </div>

      <Link to="/shop" className="mt-6 inline-block font-bold text-cheese">
        Back to the shop
      </Link>
    </div>
  )
}
