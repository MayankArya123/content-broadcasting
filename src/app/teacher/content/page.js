"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as contentService from "@/services/content.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const formatDateTime = (value) =>
  new Date(value).toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })

function getScheduleState(item) {
  const now = new Date()
  const start = new Date(item.startTime)
  const end = new Date(item.endTime)
  if (now < start) return "Upcoming"
  if (now > end) return "Expired"
  return "Live"
}

export default function MyContentPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  const loadItems = async () => {
    setLoading(true)
    try {
      const data = await contentService.getTeacherContent()
      setItems(data.slice().sort((a, b) => b.createdAt - a.createdAt))
    } catch (error) {
      setItems([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadItems()
  }, [pathname])

  const summary = useMemo(() => ({
    total: items.length,
    pending: items.filter((item) => item.status === "pending").length,
    approved: items.filter((item) => item.status === "approved").length,
    rejected: items.filter((item) => item.status === "rejected").length,
  }), [items])

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">My Content</h1>
          <p className="mt-2 text-sm text-slate-600">Track the status of your uploaded broadcasts.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Total</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : summary.total}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : summary.pending}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : summary.approved}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : summary.rejected}</p>
            </CardContent>
          </Card>
        </div>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Content library</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-slate-600">Loading content...</p>
            ) : items.length === 0 ? (
              <p className="text-slate-600">No content uploaded yet.</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 p-4 sm:flex sm:items-center sm:justify-between">
                    <div className="sm:flex sm:gap-4">
                      <div>
                        <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                        <p className="text-sm text-slate-600">{item.subject}</p>
                        <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-slate-500">Schedule</p>
                        <p className="text-sm text-slate-700">{formatDateTime(item.startTime)} → {formatDateTime(item.endTime)}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-col gap-2 sm:mt-0 sm:items-end">
                      <div className="space-x-2">
                        <Badge variant={item.status === "approved" ? "success" : item.status === "pending" ? "pending" : "destructive"}>
                          {item.status}
                        </Badge>
                        <Badge variant={getScheduleState(item) === "Live" ? "success" : getScheduleState(item) === "Expired" ? "destructive" : "pending"}>
                          {getScheduleState(item)}
                        </Badge>
                      </div>
                      {item.rejectedReason ? <p className="text-sm text-red-600">Rejected reason: {item.rejectedReason}</p> : null}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
