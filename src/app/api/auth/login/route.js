import { NextResponse } from "next/server"
import { getUserByEmail, createSession } from "@/app/api/data/store"

export async function POST(request) {
  const body = await request.json()
  const { email, password } = body
  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 })
  }
  const user = getUserByEmail(email)
  if (!user || user.password !== password) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 })
  }
  const session = createSession(email)
  return NextResponse.json(session)
}
