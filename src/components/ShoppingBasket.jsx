import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Minus, Trash2, ArrowLeft, ReceiptText } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import { calculateBill, formatINR } from '../utils/calculateBill'

export default function ShoppingBasket() {
  const { cart, updateQty, removeFromCart } = useCart()
  const navigate = useNavigate()
  const bill = calculateBill(cart, products)

  if (cart.length === 0) {
    return (
      <div className="ui-overlay min-h-screen pt-24 flex flex-col items-center justify-center text-white px-4">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <span className="text-7xl">🧺</span>
          <h2 className="text-2xl font-bold mt-4 text-center">Your basket is empty</h2>
          <p className="text-white/60 text-center mt-2">Walk through the store and add some products!</p>
          <button
            onClick={() => navigate('/store')}
            className="mt-6 mx-auto flex items-center gap-2 bg-fresh-green px-6 py-3 rounded-full font-bold hover:bg-green-700 transition"
          >
            <ArrowLeft size={18} /> Continue Shopping
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="ui-overlay min-h-screen pt-20 pb-8 px-4 max-w-3xl mx-auto text-white">
      <h1 className="text-3xl font-extrabold mb-6">🧺 Shopping Basket</h1>
      <div className="space-y-3">
        {bill.items.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="glass rounded-xl p-4 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg shrink-0" style={{ backgroundColor: item.color, boxShadow: `0 0 12px ${item.color}66` }} />
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{item.name}</p>
              <p className="text-xs text-white/60">{formatINR(item.price)} / {item.unit}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.id, item.qty - 1)} className="p-1.5 rounded-full bg-white/15 hover:bg-white/25">
                <Minus size={14} />
              </button>
              <span className="w-7 text-center font-bold text-sm">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)} className="p-1.5 rounded-full bg-white/15 hover:bg-white/25">
                <Plus size={14} />
              </button>
            </div>
            <p className="w-20 text-right font-bold text-fresh-yellow">{formatINR(item.lineTotal)}</p>
            <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300 p-1">
              <Trash2 size={18} />
            </button>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-2xl p-5 mt-6 sticky bottom-4">
        <div className="flex justify-between text-white/80 text-sm">
          <span>{bill.itemCount} items</span>
          <span>Subtotal {formatINR(bill.subtotal)}</span>
        </div>
        <div className="flex justify-between text-white/80 text-sm mt-1">
          <span>GST (5%)</span>
          <span>{formatINR(bill.gst)}</span>
        </div>
        <div className="flex justify-between font-extrabold text-xl mt-3">
          <span>Total</span>
          <span className="text-fresh-yellow">{formatINR(bill.grandTotal)}</span>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={() => navigate('/store')} className="flex-1 py-3 rounded-full bg-white/15 hover:bg-white/25 font-semibold flex items-center justify-center gap-2">
            <ArrowLeft size={16} /> Continue Shopping
          </button>
          <button
            onClick={() => navigate('/billing')}
            className="flex-1 py-3 rounded-full bg-fresh-green hover:bg-green-700 font-bold flex items-center justify-center gap-2"
          >
            <ReceiptText size={16} /> Proceed to Billing
          </button>
        </div>
      </div>
    </div>
  )
}