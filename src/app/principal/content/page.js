"use client"

import { useEffect, useMemo, useState } from "react"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as contentService from "@/services/content.service"
import { Button } from "@/components/ui/button"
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

export default function AllContentPage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState("")
  const [search, setSearch] = useState("")

  useEffect(() => {
    async function load() {
      try {
        const data = await contentService.getAllContent()
        setItems(data)
      } catch (error) {
        console.error("Failed to load content:", error)
        setItems([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filteredItems = useMemo(() => {
    const normalizedSearch = search.toLowerCase()
    return items.filter((item) => {
      if (filter && item.status !== filter) return false
      if (!normalizedSearch) return true
      return item.title.toLowerCase().includes(normalizedSearch) || item.subject.toLowerCase().includes(normalizedSearch) || item.teacherEmail.toLowerCase().includes(normalizedSearch)
    })
  }, [items, filter, search])

  return (
    <DashboardLayout role="principal">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">All Content</h1>
          <p className="mt-2 text-sm text-slate-600">Browse and filter broadcast content across all teachers.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, subject, or teacher"
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            <option value="">Filter by status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <Button variant="secondary" onClick={() => setSearch("")}>Clear search</Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Content list</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-slate-600">Loading content...</p>
            ) : filteredItems.length === 0 ? (
              <p className="text-slate-600">No content matches your criteria.</p>
            ) : (
              <div className="space-y-4">
                {filteredItems.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:flex sm:items-center sm:justify-between">
                    <div className="sm:flex-1">
                      <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-600">{item.subject} • {item.teacherEmail}</p>
                      <p className="mt-2 text-sm text-slate-500">Status: {item.status}</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-0 sm:items-center">
                      <Badge variant={item.status === "approved" ? "success" : item.status === "pending" ? "pending" : "destructive"}>{item.status}</Badge>
                      <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">{formatDateTime(item.startTime)} → {formatDateTime(item.endTime)}</span>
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
