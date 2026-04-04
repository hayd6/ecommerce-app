import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import prisma from "@/lib/prisma"
import { Resend } from "resend"
import { OrderConfirmationEmail } from "@/email/OrderConfirmation"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get("stripe-signature")!

  let event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any
    const items = JSON.parse(session.metadata.items)

    // Tạo đơn hàng
    const order = await prisma.order.create({
      data: {
        orderNumber: `ORD-${Date.now()}`,
        email: session.customer_email || "",
        status: "PAID",
        total: session.amount_total || 0,
        stripeId: session.id,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.qty,
            price: 0, // Lưu logic giá phức tạp hơn ở thực tế
          })),
        },
      },
    })

    // Gửi email
    await resend.emails.send({
      from: process.env.EMAIL_FROM!,
      to: order.email,
      subject: `Xác nhận đơn hàng #${order.orderNumber}`,
      react: OrderConfirmationEmail({ orderNumber: order.orderNumber, total: Number(order.total) }),
    })
  }

  return NextResponse.json({ received: true })
}