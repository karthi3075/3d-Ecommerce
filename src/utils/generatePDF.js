import { jsPDF } from 'jspdf'

export function downloadInvoicePDF(bill, billNo) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const W = 210
  const M = 20
  let y = 20

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.setTextColor(22, 163, 74)
  doc.text('FreshMart 3D', W / 2, y, { align: 'center' })
  y += 8
  doc.setFontSize(10)
  doc.setTextColor(100)
  doc.setFont('helvetica', 'normal')
  doc.text('Virtual Supermarket Invoice', W / 2, y, { align: 'center' })
  y += 10

  doc.setDrawColor(22, 163, 74)
  doc.line(M, y, W - M, y)
  y += 8
  doc.text(`Bill No: ${billNo}`, M, y)
  doc.text(`Date: ${new Date().toLocaleString('en-IN')}`, W - M, y, { align: 'right' })
  y += 12

  doc.setFont('helvetica', 'bold')
  doc.text('Item', M, y)
  doc.text('Qty', M + 85, y, { align: 'right' })
  doc.text('Rate', M + 110, y, { align: 'right' })
  doc.text('Amount', W - M, y, { align: 'right' })
  y += 3
  doc.line(M, y, W - M, y)
  y += 7

  doc.setFont('helvetica', 'normal')
  for (const item of bill.items) {
    if (y > 270) { doc.addPage(); y = 20 }
    doc.text(item.name, M, y)
    doc.text(`${item.qty} ${item.unit}`, M + 85, y, { align: 'right' })
    doc.text(`Rs.${item.price}`, M + 110, y, { align: 'right' })
    doc.text(`Rs.${item.lineTotal}`, W - M, y, { align: 'right' })
    y += 7
  }

  y += 3
  doc.line(M, y, W - M, y)
  y += 8
  doc.text('Subtotal', M + 110, y, { align: 'right' })
  doc.text(`Rs.${bill.subtotal}`, W - M, y, { align: 'right' })
  y += 7
  doc.text('GST (5%)', M + 110, y, { align: 'right' })
  doc.text(`Rs.${bill.gst}`, W - M, y, { align: 'right' })
  y += 7
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.text('Grand Total', M + 110, y, { align: 'right' })
  doc.text(`Rs.${bill.grandTotal}`, W - M, y, { align: 'right' })
  y += 15
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(100)
  doc.text('Thank you for shopping with FreshMart 3D!', W / 2, y, { align: 'center' })

  doc.save(`FreshMart-Invoice-${billNo}.pdf`)
}