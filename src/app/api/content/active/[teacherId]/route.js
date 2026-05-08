import { NextResponse } from "next/server"
import { getActiveItem } from "@/app/api/data/store"

export async function GET(request, { params }) {
  const { teacherId } = await params
  const items = getActiveItem(teacherId)
  if (!items || items.length === 0) {
    return NextResponse.json({ error: "No active content" }, { status: 404 })
  }
  return NextResponse.json(items)
}
