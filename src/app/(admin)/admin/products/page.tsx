import prisma from "@/lib/prisma"
import { deleteProduct } from "@/actions/products"
import Link from "next/link"

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Quản lý Sản phẩm</h1>
        <Link href="/admin/products/new" className="bg-green-600 text-white px-4 py-2 rounded">
          + Thêm Mới
        </Link>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-100 border-b border-gray-200">
            <th className="p-3">ID</th>
            <th className="p-3">Tên sản phẩm</th>
            <th className="p-3">Giá</th>
            <th className="p-3">Tồn kho</th>
            <th className="p-3">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="p-3 text-xs text-gray-500">{p.id}</td>
              <td className="p-3 font-medium">{p.name}</td>
              <td className="p-3 text-red-500">{Number(p.price).toLocaleString()}đ</td>
              <td className="p-3">{p.stock}</td>
              <td className="p-3 flex gap-2">
                <Link href={`/admin/products/edit/${p.id}`} className="text-blue-600 hover:underline">Sửa</Link>
                <form action={async () => {
                  "use server"
                  await deleteProduct(p.id)
                }}>
                  {/* Trong Client Component thực tế sẽ dùng @radix-ui/react-dialog hoặc confirm() */}
                  <button type="submit" className="text-red-600 hover:underline">Xóa</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

