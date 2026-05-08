"use client"

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/layouts/DashboardLayout"
import * as contentService from "@/services/content.service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/components/ui/toast"

const subjects = ["Math", "Science", "History", "English", "Art"]

export default function UploadPage() {
  const [title, setTitle] = useState("")
  const [subject, setSubject] = useState("")
  const [description, setDescription] = useState("")
  const [file, setFile] = useState(null)
  const [filePreview, setFilePreview] = useState("")
  const [startTime, setStartTime] = useState("")
  const [endTime, setEndTime] = useState("")
  const [rotationDuration, setRotationDuration] = useState(30)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { addToast } = useToast()
  const router = useRouter()

  useEffect(() => {
    if (!file) {
      setFilePreview("")
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setFilePreview(reader.result)
    }
    reader.readAsDataURL(file)
  }, [file])

  const validation = useMemo(() => {
    const result = {}
    if (!title.trim()) result.title = "Title is required"
    if (!subject) result.subject = "Subject is required"
    if (!file) result.file = "File is required"
    if (!startTime) result.startTime = "Start time is required"
    if (!endTime) result.endTime = "End time is required"
    if (startTime && endTime && new Date(endTime) <= new Date(startTime)) {
      result.endTime = "End time must be after start time"
    }
    if (file) {
      if (!["image/jpeg", "image/png", "image/gif"].includes(file.type)) {
        result.file = "Only JPG, PNG, GIF files are allowed"
      }
      if (file.size > 10 * 1024 * 1024) {
        result.file = "File size must be less than 10MB"
      }
    }
    return result
  }, [title, subject, startTime, endTime, file])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (Object.keys(validation).length) {
      setErrors(validation)
      return
    }
    setErrors({})
    setLoading(true)

    const session = JSON.parse(localStorage.getItem("content_broadcasting_session") || "null")
    if (!session) {
      addToast({ title: "Authentication required", description: "Please login again.", variant: "destructive" })
      router.push("/auth")
      return
    }

    const reader = new FileReader()
    reader.onload = async () => {
      try {
        await contentService.createContent({
          title: title.trim(),
          subject,
          description: description.trim(),
          fileUrl: reader.result,
          fileName: file.name,
          startTime,
          endTime,
          rotationDuration: Number(rotationDuration),
        })
        addToast({ title: "Upload successful", description: "Your content has been submitted for approval." })
        router.push("/teacher/content")
      } catch (error) {
        addToast({ title: "Upload failed", description: error.message, variant: "destructive" })
      } finally {
        setLoading(false)
      }
    }
    reader.readAsDataURL(file)
  }

  return (
    <DashboardLayout role="teacher">
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold text-slate-950">Upload Content</h1>
          <p className="mt-2 text-sm text-slate-600">Submit new broadcast material for approval.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Title</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lesson title" />
              {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Subject</label>
              <select value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 shadow-sm outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200">
                <option value="">Select subject</option>
                {subjects.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
              {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
            </div>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Add a short description" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">File upload</label>
            <Input type="file" accept="image/jpeg,image/png,image/gif" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            {errors.file && <p className="mt-1 text-sm text-red-600">{errors.file}</p>}
          </div>
          {filePreview ? (
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">Preview</p>
              <img src={filePreview} alt="Preview" className="mt-3 max-h-72 w-full rounded-3xl object-cover" />
            </div>
          ) : null}
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Start time</label>
              <Input type="datetime-local" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
              {errors.startTime && <p className="mt-1 text-sm text-red-600">{errors.startTime}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">End time</label>
              <Input type="datetime-local" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
              {errors.endTime && <p className="mt-1 text-sm text-red-600">{errors.endTime}</p>}
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">Rotation duration (seconds)</label>
              <Input type="number" min={10} value={rotationDuration} onChange={(e) => setRotationDuration(e.target.value)} />
            </div>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-800">Scheduling state:</p>
            {startTime && endTime ? (
              <Badge variant={new Date(startTime) > new Date() ? "pending" : new Date(endTime) < new Date() ? "destructive" : "success"}>
                {new Date(startTime) > new Date()
                  ? "Scheduled"
                  : new Date(endTime) < new Date()
                  ? "Expired"
                  : "Active"}
              </Badge>
            ) : (
              <p className="text-sm text-slate-600">Complete the scheduling fields to preview status.</p>
            )}
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit for approval"}
          </Button>
        </form>
      </div>
    </DashboardLayout>
  )
}
