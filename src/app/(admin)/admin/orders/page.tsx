import prisma from "@/lib/prisma"
import { updateOrderStatus } from "@/actions/orders"

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" }
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Quản lý Đơn hàng</h1>
      <table className="w-full text-left border-collapse border">
        <thead>
          <tr className="bg-gray-100 border-b">
            <th className="p-3 border-r">Mã ĐH</th>
            <th className="p-3 border-r">Email</th>
            <th className="p-3 border-r">Tổng tiền</th>
            <th className="p-3 border-r">Trạng thái</th>
            <th className="p-3">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b hover:bg-gray-50">
              <td className="p-3 border-r">{order.orderNumber}</td>
              <td className="p-3 border-r">{order.email}</td>
              <td className="p-3 border-r text-red-600 font-medium">
                {Number(order.total).toLocaleString()}đ
              </td>
              <td className="p-3 border-r">{order.status}</td>
              <td className="p-3">
                <form action={async (formData) => {
                  "use server"
                  const newStatus = formData.get("status") as string
                  await updateOrderStatus(order.id, newStatus)
                }} className="flex gap-2">
                  <select name="status" defaultValue={order.status} className="border p-1 rounded">
                    <option value="PAID">Đã thanh toán</option>
                    <option value="PROCESSING">Đang xử lý</option>
                    <option value="SHIPPED">Đang giao</option>
                    <option value="DELIVERED">Đã giao thành công</option>
                    <option value="CANCELLED">Đã hủy</option>
                  </select>
                  <button type="submit" className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700">
                    Lưu
                  </button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}