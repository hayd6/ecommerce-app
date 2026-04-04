import { NextRequest } from "next/server"
import prisma from "@/lib/prisma"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder()
      
      const sendUpdate = async () => {
        const orderCount = await prisma.order.count()
        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ orderCount })}\n\n`))
      }

      // Gửi ngay lần đầu
      await sendUpdate()

      // Giả lập polling định kỳ kiểm tra đơn hàng mới (Thực tế có thể dùng trigger/pubsub)
      const interval = setInterval(sendUpdate, 5000)

      req.signal.addEventListener("abort", () => {
        clearInterval(interval)
        controller.close()
      })
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      "Connection": "keep-alive",
    },
  })
}