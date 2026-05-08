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
    throw new Error(data?.error || "Approval request failed")
  }
  return data
}

export async function getPendingContent() {
  return request(`${API_BASE}/approval/pending`)
}

export async function approveContent(id) {
  return request(`${API_BASE}/approval/${encodeURIComponent(id)}/approve`, {
    method: "POST",
  })
}

export async function rejectContent(id, reason) {
  return request(`${API_BASE}/approval/${encodeURIComponent(id)}/reject`, {
    method: "POST",
    body: JSON.stringify({ reason }),
  })
}
