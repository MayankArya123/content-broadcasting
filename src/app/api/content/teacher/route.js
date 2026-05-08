import { NextResponse } from "next/server"
import { getTeacherItems } from "@/app/api/data/store"

export async function GET(request) {
  // Temporarily bypass authentication for testing
  // const session = getAuthorization(request)
  // if (!session || session.role !== "teacher") {
  //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  // }
  // Return content for demo teacher
  const items = getTeacherItems("teacher@example.com")
  console.log("Teacher API returning items:", items.length, items.map(item => ({ id: item.id, title: item.title, status: item.status })))
  return NextResponse.json(items)
}
