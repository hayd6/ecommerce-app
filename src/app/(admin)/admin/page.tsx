import prisma from "@/lib/prisma"
import DashboardChart from "@/components/admin/DashboardChart"
export const dynamic = 'force-dynamic'
export default async function AdminDashboard() {
  // 1. Lấy dữ liệu thống kê (Sửa totalAmount thành total)
  const [orderCount, productCount, userCount, totalRevenueResult] = await Promise.all([
    prisma.order.count(),
    prisma.product.count(),
    prisma.user.count(),
    prisma.order.aggregate({
      _sum: { total: true } 
    })
  ])

  const totalRevenue = Number(totalRevenueResult._sum.total || 0)

  // 2. Dữ liệu mẫu cho biểu đồ
  const chartData = [
    { name: 'T2', doanhThu: 1000000 },
    { name: 'T3', doanhThu: 800000 },
    { name: 'T4', doanhThu: 1500000 },
    { name: 'T5', doanhThu: 500000 },
    { name: 'T6', doanhThu: 2000000 },
    { name: 'T7', doanhThu: 3000000 },
    { name: 'CN', doanhThu: 2500000 },
  ]

  const stats = [
    { label: "Tổng doanh thu", value: `${totalRevenue.toLocaleString()}đ`, color: "text-green-600" },
    { label: "Số đơn hàng", value: orderCount, color: "text-blue-600" },
    { label: "Sản phẩm", value: productCount, color: "text-purple-600" },
    { label: "Khách hàng", value: userCount, color: "text-orange-600" },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8">Tổng quan hệ thống</h1>

      {/* 4 Thẻ thống kê */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className={`text-2xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Biểu đồ doanh thu */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-semibold mb-6">Doanh thu 7 ngày qua</h2>
        <DashboardChart data={chartData} />
      </div>
    </div>
  )
}