import { NextResponse } from "next/server"
import { getItemById, updateItem } from "@/app/api/data/store"

export async function POST(request, { params }) {
  const { id } = await params

  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid approval ID." }, { status: 400 })
  }

  const item = getItemById(decodeURIComponent(id))

  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const updated = updateItem({ ...item, status: "approved", rejectedReason: "" })
  return NextResponse.json(updated)
}
