import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"

const STATUS_MAP: Record<string, string> = {
  PENDING: "Chờ thanh toán",
  PAID: "Đã thanh toán",
  PROCESSING: "Đang chuẩn bị hàng",
  SHIPPED: "Đang giao hàng",
  DELIVERED: "Đã giao thành công",
  CANCELLED: "Đã hủy"
}

export default async function OrderTrackingPage({ params }: { params: { orderNumber: string } }) {
  const order = await prisma.order.findUnique({
    where: { orderNumber: params.orderNumber },
    include: { items: { include: { product: true } } }
  })

  if (!order) notFound()

  return (
    <div className="container mx-auto p-4 max-w-3xl mt-10">
      <div className="bg-white p-6 rounded shadow border">
        <h1 className="text-2xl font-bold mb-2">Chi tiết đơn hàng #{order.orderNumber}</h1>
        <p className="text-gray-500 mb-6">Trạng thái: <strong className="text-blue-600">{STATUS_MAP[order.status]}</strong></p>

        <div className="border-t pt-4">
          <h2 className="font-semibold mb-4">Sản phẩm đã đặt:</h2>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between py-2 border-b">
              <span>{item.product.name} (x{item.quantity})</span>
            </div>
          ))}
        </div>
        
        <div className="mt-6 text-right text-xl">
          Tổng cộng: <strong className="text-red-600">{Number(order.total).toLocaleString()}đ</strong>
        </div>
      </div>
    </div>
  )
}