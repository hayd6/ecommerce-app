"use client"

import { createContext, useContext, useState } from 'react'


import { signIn, signOut } from "next-auth/react"
import Link from "next/link"

export default function AuthButton({ session }: { session: any }) {
  if (session?.user) {
    return (
      <div className="flex items-center gap-4">
        {session.user.role === "ADMIN" && (
          <Link href="/admin" className="text-sm font-semibold text-red-600">Admin Panel</Link>
        )}
        <span className="text-sm">{session.user.name}</span>
        <button onClick={() => signOut()} className="text-sm text-gray-500 hover:text-black">
          Đăng xuất
        </button>
      </div>
    )
  }

  return (
    <button onClick={() => signIn("google")} className="bg-blue-600 text-white px-4 py-2 rounded text-sm">
      Đăng nhập Google
    </button>
  )
}