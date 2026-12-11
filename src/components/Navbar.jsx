import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBasket, Home } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { motion } from 'framer-motion'

export default function Navbar() {
  const { itemCount } = useCart()
  const navigate = useNavigate()
  return (
    <nav className="fixed top-0 inset-x-0 z-50 glass flex items-center justify-between px-4 md:px-8 py-3">
      <Link to="/" className="flex items-center gap-2">
        <span className="text-2xl">🛒</span>
        <span className="text-xl font-extrabold text-white">
          FreshMart <span className="text-fresh-green">3D</span>
        </span>
      </Link>
      <div className="flex items-center gap-3">
        <Link to="/" className="hidden md:flex text-white/80 hover:text-white text-sm items-center gap-1">
          <Home size={16} /> Home
        </Link>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate('/cart')}
          className="relative flex items-center gap-2 bg-fresh-green text-white px-4 py-2 rounded-full font-semibold text-sm hover:bg-green-700 transition"
        >
          <ShoppingBasket size={18} />
          <span className="hidden sm:inline">Basket</span>
          {itemCount > 0 && (
            <motion.span
              key={itemCount}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-fresh-yellow text-green-900 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
            >
              {itemCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </nav>
  )
}