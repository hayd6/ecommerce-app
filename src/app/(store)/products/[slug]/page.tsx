import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import AddToCartButton from "@/components/store/AddToCartButton" // Import Component nút bấm

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = await prisma.product.findUnique({ where: { slug: slug } })
  
  if (!product) return { title: "Không tìm thấy" }
  
  return {
    title: `${product.name} | MyStore`,
    description: product.description || `Mua ${product.name} chính hãng`,
  }
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await prisma.product.findUnique({
    where: { slug: slug },
    include: { category: true, reviews: true },
  })

  if (!product) notFound()

  return (
    <div className="container mx-auto p-4 mt-6">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Cột hiển thị hình ảnh */}
        <div className="md:w-1/2">
          {product.images && product.images.length > 0 ? (
            <img 
              src={product.images[0]} 
              alt={product.name} 
              className="w-full h-auto object-cover rounded-lg border shadow-sm"
            />
          ) : (
            <div className="w-full h-96 bg-gray-100 flex items-center justify-center rounded-lg border">
              <span className="text-gray-400">Chưa có ảnh</span>
            </div>
          )}
        </div>

        {/* Cột hiển thị thông tin */}
        <div className="md:w-1/2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          
          {product.category && (
            <p className="text-gray-500 mt-2">Danh mục: {product.category.name}</p>
          )}
          
          <p className="text-3xl text-red-600 my-4 font-semibold">
            {Number(product.price).toLocaleString('vi-VN')}đ
          </p>
          
          {product.stock > 0 ? (
            <p className="text-green-600 mb-4">Trạng thái: Còn hàng ({product.stock} sản phẩm)</p>
          ) : (
            <p className="text-red-500 mb-4">Trạng thái: Hết hàng</p>
          )}

          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-2">Mô tả sản phẩm:</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{product.description || "Đang cập nhật mô tả..."}</p>
          </div>
          
    
          <AddToCartButton 
            disabled={product.stock === 0}
            product={{
              id: product.id,
              name: product.name,
              price: Number(product.price),
              image: product.images?.[0]
            }}
          />
        </div>

      </div>
    </div>
  )
}