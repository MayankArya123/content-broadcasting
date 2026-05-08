import fs from "fs"

// Global store for persistence across requests
let persistentContentItems = null

const users = [
  { email: "teacher@example.com", password: "123", role: "teacher", name: "Teacher", teacherId: "1" },
  { email: "principal@example.com", password: "123", role: "principal", name: "Principal" },
]

const sessions = new Map()

const dataFile = new URL("./content-store.json", import.meta.url)

console.log("Content store file path:", dataFile.pathname)

console.log("Content store file path:", dataFile.pathname)

const initialItems = [
  {
    id: "item-1",
    teacherEmail: "teacher@example.com",
    teacherId: "1",
    title: "Algebra Basics",
    subject: "Math",
    description: "A short introduction to variables and equations.",
    fileUrl: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=800&q=80",
    fileName: "algebra.png",
    startTime: "2026-01-01T00:00:00.000Z", // Always active for demo
    endTime: "2027-01-01T00:00:00.000Z",
    rotationDuration: 20,
    status: "approved",
    rejectedReason: "",
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: "item-2",
    teacherEmail: "teacher@example.com",
    teacherId: "1",
    title: "Biology Live Session",
    subject: "Science",
    description: "Active broadcast for live biology learning.",
    fileUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    fileName: "biology.png",
    startTime: "2026-01-01T00:00:00.000Z", // Always active for demo
    endTime: "2027-01-01T00:00:00.000Z",
    rotationDuration: 30,
    status: "approved",
    rejectedReason: "",
    createdAt: Date.now() - 1000 * 60 * 40,
  },
  {
    id: "item-3",
    teacherEmail: "teacher@example.com",
    teacherId: "1",
    title: "Chemistry Basics",
    subject: "Science",
    description: "Introduction to chemical reactions and bonding.",
    fileUrl: "https://images.unsplash.com/photo-1532187863486-abbb9db649f3?auto=format&fit=crop&w=800&q=80",
    fileName: "chemistry.png",
    startTime: new Date(Date.now() + 1000 * 60 * 120).toISOString(),
    endTime: new Date(Date.now() + 1000 * 60 * 180).toISOString(),
    rotationDuration: 25,
    status: "pending",
    rejectedReason: "",
    createdAt: Date.now() - 1000 * 60 * 15,
  },
]

function loadContentItems() {
  if (persistentContentItems) {
    console.log("Using cached content items:", persistentContentItems.length)
    return persistentContentItems
  }

  try {
    if (fs.existsSync(dataFile)) {
      const raw = fs.readFileSync(dataFile, "utf-8")
      const items = JSON.parse(raw)
      console.log("Loaded content items from file:", items.length)
      persistentContentItems = items
      return items
    }
  } catch (error) {
    console.error("Failed to read content store file:", error)
  }

  console.log("Using initial content items:", initialItems.length)
  persistentContentItems = [...initialItems]
  return [...initialItems]
}

function persistContentItems(items) {
  persistentContentItems = items
  try {
    fs.writeFileSync(dataFile, JSON.stringify(items, null, 2), "utf-8")
    console.log("Persisted content items to file:", items.length)
  } catch (error) {
    console.error("Failed to write content store file:", error)
  }
}

let contentItems = loadContentItems()

if (!fs.existsSync(dataFile)) {
  persistContentItems(contentItems)
}

export function getUserByEmail(email) {
  return users.find((item) => item.email === email) || null
}

export function createSession(email) {
  const user = getUserByEmail(email)
  if (!user) return null
  const token = Buffer.from(`${email}:${Date.now()}`).toString("base64")
  const session = {
    token,
    email: user.email,
    role: user.role,
    name: user.name,
    teacherId: user.teacherId || null,
  }
  sessions.set(token, session)
  return session
}

export function getSession(token) {
  if (!token) return null
  return sessions.get(token) || null
}

export function getTeacherItems(email) {
  return contentItems.filter((item) => item.teacherEmail === email).sort((a, b) => b.createdAt - a.createdAt)
}

export function getAllItems() {
  return contentItems.slice().sort((a, b) => b.createdAt - a.createdAt)
}

export function createItem(payload) {
  const item = {
    id: `item-${Date.now()}`,
    teacherEmail: payload.teacherEmail,
    teacherId: payload.teacherId,
    title: payload.title,
    subject: payload.subject,
    description: payload.description || "",
    fileUrl: payload.fileUrl,
    fileName: payload.fileName,
    startTime: payload.startTime,
    endTime: payload.endTime,
    rotationDuration: payload.rotationDuration,
    status: "pending",
    rejectedReason: "",
    createdAt: Date.now(),
  }
  contentItems.unshift(item)
  console.log("Added item to contentItems, new count:", contentItems.length)
  persistContentItems(contentItems)
  return item
}

export function getActiveItem(teacherId) {
  const now = new Date().toISOString()
  return contentItems
    .filter((item) => item.teacherId === teacherId && item.status === "approved")
    .filter((item) => {
      // For demo content, always consider it active if it's approved
      if (item.id.startsWith('item-') && item.id.match(/^item-\d+$/)) {
        return true
      }
      // For user-uploaded content, check time windows
      return item.startTime <= now && item.endTime >= now
    })
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
}

export function getItemById(id) {
  return contentItems.find((item) => item.id === id) || null
}

export function updateItem(updated) {
  const index = contentItems.findIndex((item) => item.id === updated.id)
  if (index === -1) return null
  contentItems[index] = { ...contentItems[index], ...updated }
  persistContentItems(contentItems)
  return contentItems[index]
}

export function getPendingItems() {
  return contentItems.filter((item) => item.status === "pending").sort((a, b) => b.createdAt - a.createdAt)
}
