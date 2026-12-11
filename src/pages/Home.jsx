// src/pages/Home.jsx
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShoppingCart, Boxes } from 'lucide-react'
import { categories } from '../data/products'

export default function Home() {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen text-white flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-slate-900 to-emerald-950" />
      <div className="absolute w-96 h-96 bg-fresh-green/20 rounded-full blur-3xl -top-20 -left-20" />
      <div className="absolute w-96 h-96 bg-fresh-yellow/10 rounded-full blur-3xl -bottom-20 -right-20" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
        <span className="text-6xl">🛒</span>
        <h1 className="text-5xl md:text-7xl font-extrabold mt-4">
          FreshMart <span className="text-fresh-green">3D</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/80 mt-3">Experience Shopping in a New Dimension</p>
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <button onClick={() => navigate('/store')} className="flex items-center gap-2 bg-fresh-green px-8 py-4 rounded-full font-bold text-lg hover:bg-green-700 transition shadow-lg shadow-green-900/50">
            <ShoppingCart size={20} /> Start Shopping
          </button>
          <button onClick={() => navigate('/store')} className="flex items-center gap-2 glass px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition">
            <Boxes size={20} /> Explore Products
          </button>
        </div>
        <div className="flex flex-wrap gap-3 justify-center mt-12 max-w-2xl">
          {categories.slice(0, 4).map((c) => (
            <span key={c.id} className="glass px-4 py-2 rounded-full text-sm">{c.emoji} {c.name}</span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}