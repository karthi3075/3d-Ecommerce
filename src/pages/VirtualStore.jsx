// src/pages/VirtualStore.jsx
import { useState, useMemo } from 'react'
import Supermarket3D from '../components/Supermarket3D'
import ProductDetails from '../components/ProductDetails'
import { categories } from '../data/products'

export default function VirtualStore() {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState(null)

  const handleSelect = (p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) {
      setNotice(`No match for "${search}" — showing ${p.name}`)
      setTimeout(() => setNotice(null), 2000)
    }
    setSelected(p)
  }

  return (
    <div className="relative h-screen overflow-hidden bg-slate-900">
      <Supermarket3D filter={filter} onSelect={handleSelect} />
      <div className="ui-overlay absolute top-16 inset-x-0 z-30 flex flex-col items-center gap-3 px-4 pointer-events-none">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search products..."
          className="pointer-events-auto glass rounded-full px-5 py-2.5 text-white placeholder-white/50 w-72 outline-none focus:ring-2 ring-fresh-green"
        />
        <div className="pointer-events-auto flex gap-2 flex-wrap justify-center">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === 'all' ? 'bg-fresh-green' : 'glass'}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(filter === c.id ? 'all' : c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${filter === c.id ? 'bg-fresh-green' : 'glass'}`}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>
        {notice && <p className="text-fresh-yellow text-sm bg-black/50 px-4 py-1 rounded-full">{notice}</p>}
      </div>
      <div className="ui-overlay absolute bottom-4 left-4 z-30 glass rounded-xl px-4 py-2 text-white/70 text-xs">
        🖱️ Drag to look · WASD / Arrows to move · Click products to add
      </div>
      <ProductDetails product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}