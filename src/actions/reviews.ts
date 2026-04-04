'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function addReview(productId: string, rating: number, comment: string) {
  const session = await getServerSession(authOptions)
  
  // Ép kiểu để lấy ID an toàn
  const userId = (session?.user as any)?.id

  if (!userId) return { error: "Vui lòng đăng nhập" }

  // Kiểm tra user đã mua sản phẩm này chưa
  const hasPurchased = await prisma.order.findFirst({
    where: {
      userId: userId, // Sử dụng biến userId
      status: "DELIVERED",
      items: { some: { productId } }
    }
  })

  if (!hasPurchased) return { error: "Bạn phải mua sản phẩm mới được đánh giá" }

  try {
    await prisma.review.create({
      data: {
        userId: userId, // Sử dụng biến userId
        productId,
        rating,
        comment,
      }
    })
    revalidatePath(`/products/[slug]`, 'page')
    return { success: true }
  } catch (error) {
    return { error: "Bạn đã đánh giá sản phẩm này rồi" }
  }
}
