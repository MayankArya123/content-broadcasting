const SESSION_KEY = "content_broadcasting_session"
const API_BASE = "/api"

function getSessionFromStorage() {
  if (typeof window === "undefined") return null
  const raw = localStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error || "Login failed")
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(data))
  return data
}

export function logout() {
  localStorage.removeItem(SESSION_KEY)
}

export function getLocalSession() {
  return getSessionFromStorage()
}

export function getAuthHeaders() {
  const session = getSessionFromStorage()
  if (!session?.token) return {}
  return { Authorization: `Bearer ${session.token}` }
}
