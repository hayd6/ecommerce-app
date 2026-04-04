import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import EditProductForm from "./EditProductForm"

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const product = await prisma.product.findUnique({
    where: { id: id }
  })

  if (!product) {
    notFound()
  }
  const safeProduct = {
    ...product,
    price: Number(product.price)
  }

  return <EditProductForm product={safeProduct} />
}