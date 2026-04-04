import Link from "next/link"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import AuthButton from "@/components/store/AuthButton"
import CartIcon from "@/components/store/CartIcon"

export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-blue-600">MyStore</Link>
          
          <nav className="flex items-center gap-6">
            <Link href="/products" className="hover:text-blue-600">Sản phẩm</Link>
            <CartIcon />
            <AuthButton session={session} />
          </nav>
        </div>
      </header>
      
      <main className="flex-grow bg-gray-50">
        {children}
      </main>
      
      <footer className="bg-gray-900 text-white text-center py-6">
        <p>&copy; 2026 MyStore E-commerce.</p>
      </footer>
    </div>
  )
}