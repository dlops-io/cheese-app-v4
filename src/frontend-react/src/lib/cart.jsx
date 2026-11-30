import { createContext, useContext, useEffect, useState } from 'react'

// The shopping cart: how many of each cheese, by product ID. It lives in the browser, kept in
// localStorage so a reload keeps it; prices come from the API's catalog when the order is placed.
const CART_KEY = 'cart'
const CartContext = createContext(null)

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) ?? {}
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [quantities, setQuantities] = useState(loadCart)

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(quantities))
    } catch {
      // Storage blocked: the cart lasts until a reload
    }
  }, [quantities])

  function setQuantity(productId, quantity) {
    setQuantities((current) => {
      const next = { ...current }
      if (quantity > 0) {
        next[productId] = Math.min(quantity, 20)
      } else {
        delete next[productId]
      }
      return next
    })
  }

  const cart = {
    quantities,
    count: Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0),
    setQuantity,
    add: (productId) => setQuantity(productId, (quantities[productId] ?? 0) + 1),
    clear: () => setQuantities({}),
  }
  return <CartContext value={cart}>{children}</CartContext>
}

export function useCart() {
  return useContext(CartContext)
}

export function formatPrice(cents) {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
}
