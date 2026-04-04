"use client"

import { useState, useEffect } from "react"
import { getMoreProducts } from "@/actions/products"
import Link from "next/link"

export default function InfiniteProductList({ initialProducts }: { initialProducts: any[] }) {
  const [products, setProducts] = useState(initialProducts)
  const [page, setPage] = useState(2)
  const [hasMore, setHasMore] = useState(true)

  const loadMore = async () => {
    const newProducts = await getMoreProducts(page)
    if (newProducts.length === 0) {
      setHasMore(false)
    } else {
      setProducts((prev) => [...prev, ...newProducts])
      setPage((prev) => prev + 1)
    }
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-6">
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="border p-4 rounded hover:shadow-lg bg-white">
            <div className="aspect-square bg-gray-100 mb-4 rounded overflow-hidden">
              {p.images?.[0] && <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />}
            </div>
            <h2 className="font-semibold line-clamp-2">{p.name}</h2>
            <p className="text-red-600 font-bold mt-2">{Number(p.price).toLocaleString()}đ</p>
          </Link>
        ))}
      </div>
      
      {hasMore && (
        <div className="mt-8 flex justify-center">
          <button onClick={loadMore} className="bg-gray-200 px-6 py-2 rounded hover:bg-gray-300">
            Tải thêm sản phẩm
          </button>
        </div>
      )}
    </div>
  )
}