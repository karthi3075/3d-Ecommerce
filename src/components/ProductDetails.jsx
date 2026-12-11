import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingBasket } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { formatINR } from '../utils/calculateBill'

export default function ProductDetails({ product, onClose }) {
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  const handleAdd = () => {
    addToCart(product.id, qty)
    setAdded(true)
    setTimeout(() => {
      setAdded(false)
      onClose()
    }, 900)
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="ui-overlay fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-md glass rounded-2xl p-5 text-white shadow-2xl"
        >
          <button onClick={onClose} className="absolute top-3 right-3 text-white/70 hover:text-white">
            <X size={20} />
          </button>
          <div className="flex gap-4 items-center">
            <div
              className="w-16 h-16 rounded-xl shrink-0 flex items-center justify-center text-3xl"
              style={{ backgroundColor: product.color + '55', border: `3px solid ${product.color}` }}
            >
              ●
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{product.name}</h3>
              <p className="text-fresh-yellow font-semibold">{formatINR(product.price)} / {product.unit}</p>
            </div>
          </div>
          <p className="text-sm text-white/80 mt-3">{product.desc}</p>
          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2 rounded-full bg-white/15 hover:bg-white/25">
                <Minus size={16} />
              </button>
              <span className="font-bold text-lg w-8 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-2 rounded-full bg-white/15 hover:bg-white/25">
                <Plus size={16} />
              </button>
            </div>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleAdd}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm transition ${
                added ? 'bg-fresh-yellow text-green-900' : 'bg-fresh-green hover:bg-green-700'
              }`}
            >
              <ShoppingBasket size={16} />
              {added ? 'Added ✓' : `Add · ${formatINR(product.price * qty)}`}
            </motion.button>
 z         </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}