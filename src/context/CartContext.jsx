import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'freshmart-cart'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addToCart = (id, qty = 1) =>
    setCart((prev) => {
      const existing = prev.find((e) => e.id === id)
      if (existing) return prev.map((e) => (e.id === id ? { ...e, qty: e.qty + qty } : e))
      return [...prev, { id, qty }]
    })

  const updateQty = (id, qty) =>
    setCart((prev) =>
      qty <= 0 ? prev.filter((e) => e.id !== id) : prev.map((e) => (e.id === id ? { ...e, qty } : e))
    )

  const removeFromCart = (id) => setCart((prev) => prev.filter((e) => e.id !== id))
  const clearCart = () => setCart([])
  const itemCount = useMemo(() => cart.reduce((s, e) => s + e.qty, 0), [cart])

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeFromCart, clearCart, itemCount }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)