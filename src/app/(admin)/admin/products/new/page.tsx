"use client"

import { createProduct } from "@/actions/products"
import ImageUpload from "@/components/admin/ImageUpload"
import { useState } from "react"

export default function NewProductPage() {
  const [images, setImages] = useState<string[]>([])

  const formAction = async (formData: FormData) => {
    await createProduct(formData)
  }

  return (
    <div className="p-6 max-w-2xl bg-white rounded shadow mt-6">
      <h1 className="text-2xl font-bold mb-6">Thêm Sản phẩm mới</h1>
      
      <form action={formAction} className="flex flex-col gap-4">
        <div>
          <label className="block font-medium mb-1">Tên sản phẩm</label>
          <input name="name" type="text" required className="w-full border p-2 rounded" />
        </div>
        
        <div>
          <label className="block font-medium mb-1">Đường dẫn (Slug)</label>
          <input name="slug" type="text" required className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Mô tả chi tiết</label>
          <textarea 
            name="description" 
            className="w-full border p-2 rounded h-32"
            placeholder="Nhập mô tả sản phẩm vào đây..."
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block font-medium mb-1">Giá</label>
            <input name="price" type="number" required className="w-full border p-2 rounded" />
          </div>
          <div className="flex-1">
            <label className="block font-medium mb-1">Tồn kho</label>
            <input name="stock" type="number" required className="w-full border p-2 rounded" />
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">ID Danh mục</label>
          <input name="categoryId" type="text" required className="w-full border p-2 rounded" />
        </div>

        <div>
          <label className="block font-medium mb-1">Hình ảnh</label>
          <ImageUpload onUpload={(url) => setImages(prev => [...prev, url])} />
          <input type="hidden" name="images" value={images.join(',')} />
        </div>

        <button type="submit" className="bg-green-600 text-white py-2 rounded font-bold hover:bg-green-700 mt-4">
          Lưu Sản phẩm
        </button>
      </form>
    </div>
  )
}
