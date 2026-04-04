"use client"

import { useCartStore } from "@/store/useCartStore"

interface AddToCartButtonProps {
  product: {
    id: string
    name: string
    price: number
    image?: string
  }
  disabled?: boolean
}

export default function AddToCartButton({ product, disabled }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem)

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    } as any)
    alert("Đã thêm vào giỏ hàng!")
  }

  return (
    <button
      onClick={handleAdd}
      disabled={disabled}
      className={`px-8 py-3 rounded text-white font-bold text-lg transition-colors ${
        disabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
      }`}
    >
      Thêm vào giỏ
    </button>
  )
}
