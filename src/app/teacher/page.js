"use client"

import { useEffect, useMemo, useState } from "react"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as contentService from "@/services/content.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function TeacherDashboardPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await contentService.getTeacherContent()
        setItems(data)
      } catch (error) {
        setItems([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const stats = useMemo(() => {
    const total = items.length
    const pending = items.filter((item) => item.status === "pending").length
    const approved = items.filter((item) => item.status === "approved").length
    const rejected = items.filter((item) => item.status === "rejected").length
    return { total, pending, approved, rejected }
  }, [items])

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Teacher Dashboard</h1>
            <p className="mt-2 text-sm text-slate-600">Review your content status and manage broadcasts.</p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Total Uploaded</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : stats.total}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Pending</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : stats.pending}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : stats.approved}</p>
            </CardContent>
          </Card>
          <Card className="p-6">
            <CardHeader>
              <CardTitle>Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{loading ? "..." : stats.rejected}</p>
            </CardContent>
          </Card>
        </div>
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle>Recent uploads</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-slate-600">Loading content...</p>
            ) : items.length === 0 ? (
              <p className="text-slate-600">You have not uploaded any content yet.</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                        <p className="text-sm text-slate-600">{item.subject}</p>
                      </div>
                      <Badge variant={item.status === "approved" ? "success" : item.status === "pending" ? "pending" : "destructive"}>
                        {item.status}
                      </Badge>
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
