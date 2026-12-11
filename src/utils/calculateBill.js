export const GST_RATE = 0.05

export function calculateBill(cart, products) {
  const items = cart
    .map((entry) => {
      const product = products.find((p) => p.id === entry.id)
      if (!product) return null
      return { ...product, qty: entry.qty, lineTotal: product.price * entry.qty }
    })
    .filter(Boolean)

  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0)
  const gst = Math.round(subtotal * GST_RATE)
  const grandTotal = subtotal + gst
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
  return { items, subtotal, gst, grandTotal, itemCount }
}

export const formatINR = (n) => '₹' + n.toLocaleString('en-IN')