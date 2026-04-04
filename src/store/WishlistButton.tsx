"use client"

import { useWishlistStore } from "@/store/useWishlistStore"
import { Heart } from "lucide-react"

export default function WishlistButton({ productId }: { productId: string }) {
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const active = isInWishlist(productId)

  return (
    <button 
      onClick={() => toggleWishlist(productId)}
      className="p-2 border rounded-full hover:bg-gray-100 transition-colors"
    >
      <Heart className={active ? "fill-red-500 text-red-500" : "text-gray-400"} />
    </button>
  )
}