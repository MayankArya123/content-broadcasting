"use client"

import { useEffect, useMemo, useState } from "react"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as contentService from "@/services/content.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PrincipalDashboardPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const data = await contentService.getAllContent()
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
    <DashboardLayout role="principal">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Principal Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">Monitor broadcast content across all teachers.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-6">
            <CardHeader>
              <CardTitle>All content</CardTitle>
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
        <Card>
          <CardHeader>
            <CardTitle>All Content</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-slate-600">Loading content...</p>
            ) : items.length === 0 ? (
              <p className="text-slate-600">No content uploaded yet.</p>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{item.subject}</p>
                        <p className="mt-2 text-sm text-slate-500">{item.description}</p>
                        <p className="mt-2 text-sm text-slate-500">Teacher: {item.teacherEmail}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          Status: <span className="font-medium capitalize">{item.status}</span>
                        </p>
                        {item.rejectedReason && (
                          <p className="mt-1 text-xs text-red-600">Reason: {item.rejectedReason}</p>
                        )}
                      </div>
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
