"use client"

import { useState } from "react"
import { useCartStore } from "@/store/useCartStore"

type Variant = { id: string; size: string | null; color: string | null; stock: number; priceDiff: number }

export default function VariantSelector({ product, variants }: { product: any, variants: Variant[] }) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(variants[0] || null)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      variantId: selectedVariant?.id,
      name: `${product.name} ${selectedVariant ? `(${selectedVariant.size} - ${selectedVariant.color})` : ''}`,
      price: Number(product.price) + Number(selectedVariant?.priceDiff || 0),
      quantity: 1,
    })
    alert("Đã thêm vào giỏ hàng")
  }

  return (
    <div className="mt-4">
      {variants.length > 0 && (
        <div className="flex gap-2 mb-4">
          {variants.map(v => (
            <button
              key={v.id}
              onClick={() => setSelectedVariant(v)}
              className={`border px-3 py-1 rounded ${selectedVariant?.id === v.id ? 'border-blue-600 bg-blue-50' : ''}`}
            >
              {v.size} - {v.color}
            </button>
          ))}
        </div>
      )}
      
      <p className="text-xl font-bold text-red-600 mb-4">
        {(Number(product.price) + Number(selectedVariant?.priceDiff || 0)).toLocaleString()}đ
      </p>

      <button
        onClick={handleAddToCart}
        disabled={selectedVariant?.stock === 0}
        className="bg-black text-white px-6 py-2 rounded disabled:bg-gray-400"
      >
        {selectedVariant?.stock === 0 ? "Hết hàng" : "Thêm vào giỏ"}
      </button>
    </div>
  )
}