import Link from "next/link"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-bold mb-8 text-blue-400">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <Link href="/admin" className="hover:text-gray-300">Dashboard</Link>
          <Link href="/admin/products" className="hover:text-gray-300">Sản phẩm</Link>
          <Link href="/admin/orders" className="hover:text-gray-300">Đơn hàng</Link>
        </nav>
        <Link href="/" className="mt-auto text-sm text-gray-400 hover:text-white">← Về trang chủ</Link>
      </aside>

      <main className="flex-1 bg-gray-100">
        {children}
      </main>
    </div>
  )
}