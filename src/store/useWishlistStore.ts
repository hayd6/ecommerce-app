import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistState {
  items: string[] // Chỉ lưu Product ID
  toggleWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      toggleWishlist: (productId) => set((state) => {
        const exists = state.items.includes(productId)
        return {
          items: exists 
            ? state.items.filter(id => id !== productId) 
            : [...state.items, productId]
        }
      }),
      isInWishlist: (productId) => get().items.includes(productId),
    }),
    {
      name: 'ecommerce-wishlist',
    }
  )
)