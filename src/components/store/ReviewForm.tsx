"use client"

import { useState } from "react"
import { addReview } from "@/actions/reviews"

export default function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage("Đang gửi...")
    
    const result = await addReview(productId, rating, comment)
    
    if (result.error) {
      setMessage(result.error)
    } else {
      setMessage("Đánh giá thành công! Cảm ơn bạn.")
      setComment("")
      setRating(5)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 border-t pt-6">
      <h3 className="text-xl font-bold mb-4">Viết đánh giá của bạn</h3>
      
      <div className="mb-4">
        <label className="block mb-2 font-medium">Đánh giá sao</label>
        <select 
          value={rating} 
          onChange={(e) => setRating(Number(e.target.value))}
          className="border p-2 rounded w-32"
        >
          {[5, 4, 3, 2, 1].map(num => (
            <option key={num} value={num}>{num} Sao</option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-medium">Nhận xét</label>
        <textarea 
          required
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="Chia sẻ cảm nhận của bạn về sản phẩm này..."
        />
      </div>

      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded">
        Gửi đánh giá
      </button>

      {message && <p className="mt-4 text-sm text-red-500 font-medium">{message}</p>}
    </form>
  )
}