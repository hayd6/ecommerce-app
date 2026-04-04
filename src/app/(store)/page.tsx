import Link from "next/link"

export default function HomePage() {
  return (
    <div className="container mx-auto p-4 text-center mt-20">
      <h1 className="text-4xl font-bold mb-6 text-blue-600">Chào mừng đến với MyStore</h1>
      <Link href="/products" className="bg-blue-600 text-white px-6 py-3 rounded text-lg font-bold hover:bg-blue-700">
        Khám phá Sản Phẩm
      </Link>
    </div>
  )
}