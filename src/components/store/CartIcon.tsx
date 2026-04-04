"use client"

import Link from "next/link"
import { useCartStore } from "@/store/useCartStore"
import { ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

export default function CartIcon() {
  const [mounted, setMounted] = useState(false)
  const items = useCartStore((state) => state.items)

  // Khắc phục lỗi Hydration mismatch của Zustand persist khi render ở Server vs Client
  useEffect(() => {
    setMounted(true)
  }, [])

  const itemCount = items.reduce((total, item) => total + item.quantity, 0)

  if (!mounted) {
    return (
      <Link href="/cart" className="relative p-2 text-gray-600">
        <ShoppingCart className="w-6 h-6" />
      </Link>
    )
  }

  return (
    <Link href="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors">
      <ShoppingCart className="w-6 h-6" />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </Link>
  )
}