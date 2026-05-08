import { NextResponse } from "next/server"
import { getSession, getItemById, updateItem } from "@/app/api/data/store"

function getAuthorization(request) {
  const tokenHeader = request.headers.get("authorization")
  if (!tokenHeader?.startsWith("Bearer ")) return null
  return getSession(tokenHeader.replace("Bearer ", ""))
}

export async function GET(request, { params }) {
  const session = getAuthorization(request)
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid content ID." }, { status: 400 })
  }

  const item = getItemById(decodeURIComponent(id))
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  if (session.role === "principal" || item.teacherEmail === session.email) {
    return NextResponse.json(item)
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 })
}

export async function PATCH(request, { params }) {
  const session = getAuthorization(request)
  if (!session || session.role !== "principal") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Invalid content ID." }, { status: 400 })
  }

  const item = getItemById(decodeURIComponent(id))
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
  const body = await request.json()
  const updated = updateItem({ ...item, ...body })
  return NextResponse.json(updated)
}
