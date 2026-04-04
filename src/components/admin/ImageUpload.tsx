"use client"

import { CldUploadWidget } from "next-cloudinary"
import { useState } from "react"

export default function ImageUpload({ onUpload }: { onUpload: (url: string) => void }) {
  const [images, setImages] = useState<string[]>([])

  const handleSuccess = (result: any) => {
    const url = result.info.secure_url
    setImages((prev) => [...prev, url])
    onUpload(url)
  }

  return (
    <div className="mb-4">
      <CldUploadWidget uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET} onSuccess={handleSuccess}>
        {({ open }) => (
          <button 
            type="button" 
            onClick={() => open()} 
            className="bg-gray-200 border border-gray-400 px-4 py-2 rounded text-sm hover:bg-gray-300"
          >
            Upload Ảnh
          </button>
        )}
      </CldUploadWidget>

      <div className="flex gap-2 mt-4">
        {images.map((img, i) => (
          <img key={i} src={img} alt="Uploaded" className="w-24 h-24 object-cover border rounded" />
        ))}
      </div>
    </div>
  )
}