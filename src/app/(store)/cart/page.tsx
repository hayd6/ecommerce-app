"use client"

import { useCartStore } from "@/store/useCartStore"
import { useState } from "react"

export default function CartPage() {
  const { items, removeItem, updateQty } = useCartStore()
  const [loading, setLoading] = useState(false)

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = async () => {
    setLoading(true)
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        items: items.map(i => ({ productId: i.productId, quantity: i.quantity })),
        email: "khachhang@example.com" // Thực tế lấy từ session user
      })
    })
    const data = await res.json()
    if (data.url) window.location.href = data.url
    setLoading(false)
  }

  if (items.length === 0) return <div className="p-8 text-center">Giỏ hàng trống</div>

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-2xl font-bold mb-6">Giỏ hàng của bạn</h1>
      
      <div className="flex flex-col gap-4">
        {items.map(item => (
          <div key={`${item.productId}-${item.variantId}`} className="flex items-center justify-between border-b pb-4">
            <div>
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-red-500">{item.price.toLocaleString()}đ</p>
            </div>
            <div className="flex items-center gap-4">
              <input 
                type="number" 
                min="1" 
                value={item.quantity}
                onChange={(e) => updateQty(item.productId, Number(e.target.value), item.variantId)}
                className="w-16 border text-center rounded"
              />
              <button onClick={() => removeItem(item.productId, item.variantId)} className="text-red-500 text-sm">
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right">
        <p className="text-xl mb-4">Tổng tiền: <strong className="text-red-600">{total.toLocaleString()}đ</strong></p>
        <button 
          onClick={handleCheckout} 
          disabled={loading}
          className="bg-blue-600 text-white px-8 py-3 rounded text-lg font-bold disabled:opacity-50"
        >
          {loading ? "Đang xử lý..." : "Thanh toán Stripe"}
        </button>
      </div>
    </div>
  )
}