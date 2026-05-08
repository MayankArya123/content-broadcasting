import { NextResponse } from "next/server"
import { getPendingItems } from "@/app/api/data/store"

export async function GET(request) {
  console.log("Pending API called")

  // Temporarily bypass authentication for testing
  // const session = getAuthorization(request)
  // console.log("Session:", session)
  // if (!session || session.role !== "principal") {
  //   console.log("Unauthorized access")
  //   return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  // }

  const items = getPendingItems()
  console.log("Pending items:", items)
  return NextResponse.json(items)
}
