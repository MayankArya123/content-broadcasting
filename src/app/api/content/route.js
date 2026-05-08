import { NextResponse } from "next/server"
import { getAllItems, createItem } from "@/app/api/data/store"

export async function GET(request) {
  // Temporarily bypass authentication for testing
  // const session = getAuthorization(request)
  // if (!session || session.role !== "principal") {
  //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  // }
  const items = getAllItems()
  return NextResponse.json(items)
}

export async function POST(request) {
  // Temporarily bypass authentication for testing
  // const session = getAuthorization(request)
  // if (!session || session.role !== "teacher") {
  //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  // }
  const payload = await request.json()
  console.log("Creating content with payload:", payload)
  const item = createItem({
    teacherEmail: "teacher@example.com", // Default for demo
    teacherId: "1", // Default for demo
    title: payload.title,
    subject: payload.subject,
    description: payload.description || "",
    fileUrl: payload.fileUrl,
    fileName: payload.fileName,
    startTime: payload.startTime,
    endTime: payload.endTime,
    rotationDuration: payload.rotationDuration,
  })
  console.log("Created item:", item)
  return NextResponse.json(item)
}
