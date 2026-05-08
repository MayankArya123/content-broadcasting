"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"

const navLinks = {
  teacher: [
    { label: "Overview", path: "/teacher" },
    { label: "Upload Content", path: "/teacher/upload" },
    { label: "My Content", path: "/teacher/content" },
  ],
  principal: [
    { label: "Overview", path: "/principal" },
    { label: "Pending", path: "/principal/pending" },
    { label: "All Content", path: "/principal/content" },
  ],
}

export function DashboardLayout({ children, role }) {
  const { user, logout, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/auth")
        return
      }
      if (user.role !== role) {
        router.push("/auth")
      }
    }
  }, [loading, user, role, router])

  if (loading) {
    return <div className="min-h-screen bg-slate-50 p-6">Loading...</div>
  }

  if (!user) {
    return null
  }

  const displayUser = user

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="w-full max-w-xs rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{role === "teacher" ? "Teacher Panel" : "Principal Panel"}</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">{displayUser.name}</h2>
            <p className="mt-1 text-sm text-slate-600">{displayUser.email}</p>
          </div>
          <nav className="space-y-2">
            {navLinks[role].map((item) => (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className="w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-8">
            <Button variant="outline" className="w-full" onClick={logout}>
              Logout
            </Button>
          </div>
        </aside>
        <main className="flex-1">{children}</main>
      </div>
    </div>
  )
}
