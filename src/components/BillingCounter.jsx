import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, Printer, RotateCcw, PartyPopper } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import { calculateBill, formatINR } from '../utils/calculateBill'
import { downloadInvoicePDF } from '../utils/generatePDF'

export default function BillingCounter() {
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()
  const [billNo] = useState(() => 'FM' + Date.now().toString().slice(-8))
  const [confirmed, setConfirmed] = useState(false)
  const bill = calculateBill(cart, products)

  const startNew = () => {
    clearCart()
    navigate('/store')
  }

  if (confirmed) {
    return (
      <div className="ui-overlay min-h-screen flex flex-col items-center justify-center text-white px-4 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
          <PartyPopper size={64} className="text-fresh-yellow mx-auto" />
          <h1 className="text-3xl font-extrabold mt-4">Order Confirmed!</h1>
          <p className="text-white/70 mt-2">Bill {billNo} · {formatINR(bill.grandTotal)}</p>
          <button onClick={startNew} className="mt-6 bg-fresh-green px-6 py-3 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-green-700">
            <RotateCcw size={16} /> Start New Shopping
          </button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="ui-overlay min-h-screen pt-20 pb-10 px-4 max-w-md mx-auto text-white">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="bg-white text-gray-900 rounded-2xl p-6 shadow-2xl font-mono text-sm">
        <div className="text-center border-b-2 border-dashed border-gray-300 pb-3">
          <p className="font-sans font-extrabold text-xl text-green-700">FreshMart 3D</p>
          <p className="text-xs text-gray-500">Bill No: {billNo}</p>
          <p className="text-xs text-gray-500">{new Date().toLocaleString('en-IN')}</p>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="flex justify-between text-gray-500 text-xs font-bold">
            <span>ITEM</span><span>QTY</span><span>RATE</span><span>AMT</span>
          </div>
          {bill.items.map((i) => (
            <div key={i.id} className="flex justify-between">
              <span className="truncate w-24">{i.name}</span>
              <span>{i.qty} {i.unit}</span>
              <span>{i.price}</span>
              <span className="font-bold">{i.lineTotal}</span>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-dashed border-gray-300 mt-3 pt-3 space-y-1">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(bill.subtotal)}</span></div>
          <div className="flex justify-between"><span>GST (5%)</span><span>{formatINR(bill.gst)}</span></div>
          <div className="flex justify-between font-extrabold text-base"><span>GRAND TOTAL</span><span>{formatINR(bill.grandTotal)}</span></div>
        </div>
        <p className="text-center text-xs text-gray-500 mt-4">Thank you for shopping with FreshMart 3D!</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 mt-5">
        <button onClick={() => downloadInvoicePDF(bill, billNo)} className="py-3 rounded-xl bg-fresh-green font-bold flex items-center justify-center gap-2 hover:bg-green-700">
          <Download size={16} /> PDF
        </button>
        <button onClick={() => window.print()} className="py-3 rounded-xl bg-white/15 hover:bg-white/25 font-bold flex items-center justify-center gap-2">
          <Printer size={16} /> Print
        </button>
      </div>
      <button
        onClick={() => setConfirmed(true)}
        disabled={cart.length === 0}
        className="w-full mt-3 py-3 rounded-xl bg-fresh-yellow text-green-900 font-extrabold hover:bg-yellow-400 disabled:opacity-40"
      >
        Generate Bill
      </button>
      {cart.length === 0 && (
        <button onClick={() => navigate('/store')} className="w-full mt-3 py-3 rounded-xl bg-white/15 hover:bg-white/25 font-semibold">
          Basket is empty — go shopping
        </button>
      )}
    </div>
  )
}