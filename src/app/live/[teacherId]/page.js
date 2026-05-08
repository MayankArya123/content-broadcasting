"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import * as contentService from "@/services/content.service"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const formatDateTime = (value) =>
  new Date(value).toLocaleString(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })

export default function LivePage() {
  const params = useParams()
  const teacherId = params.teacherId
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [teacherName, setTeacherName] = useState("")

  useEffect(() => {
    async function load() {
      try {
        const data = await contentService.getActiveContentForTeacher(teacherId)
        const items = Array.isArray(data) ? data : [data]
        setContent(items)
        if (items.length > 0) {
          // Get teacher name from the first item
          setTeacherName(items[0].teacherEmail.split('@')[0].replace(/^\w/, c => c.toUpperCase()))
        }
      } catch (error) {
        setContent([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [teacherId])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      {loading ? (
        <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm">Loading...</div>
      ) : content.length === 0 ? (
        <Card className="w-full max-w-2xl rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm text-center">
          <CardHeader>
            <CardTitle>No content available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-600">There is no active broadcast for this teacher right now.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="w-full max-w-4xl space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-semibold text-slate-950">Live Broadcasts</h1>
            <p className="mt-2 text-sm text-slate-600">by {teacherName || `Teacher ${teacherId}`}</p>
          </div>
          {content.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <CardTitle>{item.title}</CardTitle>
                    <p className="text-sm text-slate-600">{item.subject}</p>
                  </div>
                  <Badge variant="success">Live</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 lg:grid-cols-2">
                  <img src={item.fileUrl} alt={item.title} className="h-80 w-full rounded-3xl object-cover" />
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">{item.description}</p>
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">Start time</p>
                      <p className="text-base font-semibold text-slate-950">{formatDateTime(item.startTime)}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">End time</p>
                      <p className="text-base font-semibold text-slate-950">{formatDateTime(item.endTime)}</p>
                    </div>
                    <div className="rounded-3xl bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">Rotation duration</p>
                      <p className="text-base font-semibold text-slate-950">{item.rotationDuration}s</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  )
}
