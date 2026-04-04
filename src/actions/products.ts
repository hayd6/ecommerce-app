'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { z } from 'zod'

const ProductSchema = z.object({
  name: z.string().min(3, "Tên phải có ít nhất 3 ký tự"),
  slug: z.string().min(3),
  description: z.string().optional(),
  price: z.coerce.number().positive("Giá phải lớn hơn 0"),
  stock: z.coerce.number().int().min(0),
  categoryId: z.string(),
  images: z.array(z.string()).default([]),
})

export async function createProduct(formData: FormData) {
  const data = Object.fromEntries(formData)
  const imagesStr = formData.get('images') as string
  const images = imagesStr ? imagesStr.split(',') : []

  const result = ProductSchema.safeParse({ ...data, images })

  if (!result.success) {
    return { error: result.error.flatten().fieldErrors }
  }

  await prisma.product.create({
    data: result.data,
  })

  revalidatePath('/products')
  revalidatePath('/admin/products')
  redirect('/admin/products')
}

export async function deleteProduct(id: string) {
  await prisma.product.delete({
    where: { id },
  })

  revalidatePath('/products')
  revalidatePath('/admin/products')
  return { success: true }
}

export async function getMoreProducts(page: number, limit: number = 8) {
  return await prisma.product.findMany({
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: "desc" },
  })
}

export async function updateProduct(id: string, formData: FormData) {
  const data = Object.fromEntries(formData)
  const imagesStr = formData.get('images') as string
  const images = imagesStr ? imagesStr.split(',') : []

  const result = ProductSchema.safeParse({ ...data, images })

  if (!result.success) {
    return { error: result.error.flatten().fieldErrors }
  }

  await prisma.product.update({
    where: { id },
    data: result.data,
  })

  revalidatePath('/products')
  revalidatePath('/admin/products')
  redirect('/admin/products')
}