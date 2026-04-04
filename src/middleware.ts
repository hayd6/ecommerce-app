import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Nếu vào route admin mà role không phải ADMIN thì đẩy về trang chủ
    if (req.nextUrl.pathname.startsWith("/admin") && req.nextauth.token?.role !== "ADMIN") {
      return NextResponse.rewrite(new URL("/", req.url))
    }
  },
  {
    callbacks: {
      // Yêu cầu phải có token (đã đăng nhập) mới chạy logic kiểm tra bên trên
      authorized: ({ token }) => !!token,
    },
  }
)

export const config = {
  matcher: ["/admin/:path*"],
}