import { getAuthHeaders } from "@/services/auth.service"

const API_BASE = "/api"

async function request(path, options = {}) {
  const headers = {
    ...getAuthHeaders(),
    ...options.headers,
  }

  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json"
  }

  const response = await fetch(path, {
    ...options,
    headers,
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error || "Failed to fetch content")
  }
  return data
}

export async function getTeacherContent() {
  return request(`${API_BASE}/content/teacher`)
}

export async function getAllContent() {
  return request(`${API_BASE}/content`)
}

export async function createContent(payload) {
  console.log("Creating content with payload:", payload)
  const result = await request(`${API_BASE}/content`, {
    method: "POST",
    body: JSON.stringify(payload),
  })
  console.log("Content creation result:", result)
  return result
}

export async function getActiveContentForTeacher(teacherId) {
  return request(`${API_BASE}/content/active/${encodeURIComponent(teacherId)}`)
}
