import { NextRequest, NextResponse } from "next/server"
import prisma from "@/lib/prisma"
import { stripe } from "@/lib/stripe"

export async function POST(req: NextRequest) {
  try {
    const { items, email } = await req.json()

    // Lấy giá thực tế từ DB
    const productIds = items.map((i: any) => i.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    })

    const line_items = items.map((item: any) => {
      const product = products.find((p) => p.id === item.productId)
      if (!product) throw new Error("Sản phẩm không tồn tại")

      return {
        price_data: {
          currency: "vnd",
          product_data: { name: product.name },
          unit_amount: Number(product.price), // Giá từ DB
        },
        quantity: item.quantity,
      }
    })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      customer_email: email,
      metadata: {
        items: JSON.stringify(items.map((i: any) => ({ id: i.productId, qty: i.quantity }))),
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/cart`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    return NextResponse.json({ error: "Lỗi tạo session thanh toán" }, { status: 500 })
  }
}