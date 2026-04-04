'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function addReview(productId: string, rating: number, comment: string) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) return { error: "Vui lòng đăng nhập" }

  // Kiểm tra user đã mua sản phẩm này chưa
  const hasPurchased = await prisma.order.findFirst({
    where: {
      userId: session.user.id,
      status: "DELIVERED",
      items: { some: { productId } }
    }
  })

  if (!hasPurchased) return { error: "Bạn phải mua sản phẩm mới được đánh giá" }

  try {
    await prisma.review.create({
      data: {
        userId: session.user.id,
        productId,
        rating,
        comment,
      }
    })
    revalidatePath(`/products/[slug]`, 'page')
    return { success: true }
  } catch (error) {
    return { error: "Bạn đã đánh giá sản phẩm này rồi" } // Bắt lỗi Unique constraint
  }
}