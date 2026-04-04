import prisma from "@/lib/prisma"
import Link from "next/link"

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ 
    q?: string; 
    category?: string; 
    sort?: string; 
    stock?: string 
  }>
}) {
  const { q, category, sort, stock } = await searchParams

  // Xử lý điều kiện lọc
  const where: any = {
    AND: [
      q ? { name: { contains: q, mode: "insensitive" } } : {},
      category ? { category: { slug: category } } : {},
    ],
  }

  // Lọc theo trạng thái kho hàng
  if (stock === "in-stock") {
    where.AND.push({ stock: { gt: 0 } })
  } else if (stock === "out-of-stock") {
    where.AND.push({ stock: 0 })
  }

  // Xử lý sắp xếp
  const orderBy: any = 
    sort === "price-asc" ? { price: "asc" } :
    sort === "price-desc" ? { price: "desc" } :
    sort === "oldest" ? { createdAt: "asc" } :
    { createdAt: "desc" }

  const products = await prisma.product.findMany({
    where,
    orderBy,
  })

  return (
    <div className="container mx-auto p-4 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Danh sách sản phẩm</h1>
        
        {/* Thanh Filter nhanh bằng URL */}
        <div className="flex gap-4 text-sm">
          <Link href="/products?stock=in-stock" className="text-blue-600 hover:underline">Còn hàng</Link>
          <Link href="/products?stock=out-of-stock" className="text-blue-600 hover:underline">Hết hàng</Link>
          <Link href="/products?sort=price-asc" className="text-blue-600 hover:underline">Giá tăng dần</Link>
          <Link href="/products" className="text-gray-500 hover:underline">Xóa lọc</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <Link key={p.id} href={`/products/${p.slug}`} className="group border p-4 rounded hover:shadow-lg transition flex flex-col">
            <div className="overflow-hidden rounded-md mb-4">
               {p.images?.[0] ? (
                <img src={p.images[0]} alt={p.name} className="w-full h-48 object-cover group-hover:scale-105 transition" />
              ) : (
                <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400">Không có ảnh</div>
              )}
            </div>

            <h2 className="font-semibold text-lg">{p.name}</h2>
            <p className="text-red-500 font-bold">{Number(p.price).toLocaleString('vi-VN')}đ</p>
            
            <div className="mt-2">
              {p.stock > 0 ? (
                <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded">Còn {p.stock} sp</span>
              ) : (
                <span className="text-xs text-red-600 bg-red-50 px-2 py-1 rounded">Hết hàng</span>
              )}
            </div>
          </Link>
        ))}
      </div>
      
      {products.length === 0 && (
        <div className="text-center py-20 text-gray-500">Không tìm thấy sản phẩm nào phù hợp.</div>
      )}
    </div>
  )
}