"use client"

import { updateProduct } from "@/actions/products"
import ImageUpload from "@/components/admin/ImageUpload"
import { useState } from "react"

export default function EditProductForm({ product }: { product: any }) {
  const [images, setImages] = useState<string[]>(product.images || [])
  const updateProductWithId = updateProduct.bind(null, product.id)

  return (
    <div className="p-6 max-w-2xl bg-white rounded shadow mt-6">
      <h1 className="text-2xl font-bold mb-6">Sửa Sản phẩm</h1>
      
      <form action={updateProductWithId} className="flex flex-col gap-4">
        <div>
          <label className="block font-medium mb-1">Tên sản phẩm</label>
          <input name="name" type="text" defaultValue={product.name} required className="w-full border p-2 rounded" />
        </div>
        
        <div>
          <label className="block font-medium mb-1">Đường dẫn (Slug)</label>
          <input name="slug" type="text" defaultValue={product.slug} required className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Mô tả chi tiết</label>
          <textarea 
            name="description" 
            defaultValue={product.description || ""} 
            className="w-full border p-2 rounded h-32"
            placeholder="Nhập mô tả sản phẩm vào đây..."
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block font-medium mb-1">Giá</label>
            <input name="price" type="number" defaultValue={Number(product.price)} required className="w-full border p-2 rounded" />
          </div>
          <div className="flex-1">
            <label className="block font-medium mb-1">Tồn kho</label>
            <input name="stock" type="number" defaultValue={product.stock} required className="w-full border p-2 rounded" />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">ID Danh mục</label>
          <input name="categoryId" type="text" defaultValue={product.categoryId} required className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Hình ảnh</label>
          <ImageUpload onUpload={(url) => setImages(prev => [...prev, url])} />
          
          <div className="flex gap-2 mt-4">
            {images.map((img, i) => (
              <img key={i} src={img} alt="Product" className="w-24 h-24 object-cover border rounded" />
            ))}
          </div>
          <input type="hidden" name="images" value={images.join(',')} />
        </div>

        <button type="submit" className="bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700 mt-4">
          Cập nhật Sản phẩm
        </button>
      </form>
    </div>
  )
}