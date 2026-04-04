"use client"

import Link from "next/link"
import { useEffect } from "react"
import { useCartStore } from "@/store/useCartStore"

export default function CheckoutSuccessPage() {
  const clearCart = useCartStore(state => state.clearCart)

  useEffect(() => {
    // Xóa giỏ hàng khi thanh toán thành công
    clearCart()
  }, [clearCart])

  return (
    <div className="container mx-auto p-4 min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="bg-green-100 text-green-700 p-6 rounded-full mb-6">
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-4">Thanh toán thành công!</h1>
      <p className="text-gray-600 mb-8 max-w-md">
        Cảm ơn bạn đã mua hàng. Hóa đơn và thông tin xác nhận đã được gửi vào email của bạn.
      </p>
      
      <div className="flex gap-4">
        <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded font-bold hover:bg-blue-700">
          Tiếp tục mua sắm
        </Link>
      </div>
    </div>
  )
}