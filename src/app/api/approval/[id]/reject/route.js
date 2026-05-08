import { NextResponse } from "next/server"
import { getItemById, updateItem } from "@/app/api/data/store"

export async function POST(request, { params }) {
  const { id } = await params

  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid approval ID." }, { status: 400 })
  }

  const body = await request.json()
  const { reason } = body

  if (!reason || typeof reason !== "string") {
    return NextResponse.json({ error: "Rejection reason is required." }, { status: 400 })
  }

  const item = getItemById(decodeURIComponent(id))

  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const updated = updateItem({ ...item, status: "rejected", rejectedReason: reason })
  return NextResponse.json(updated)
}
