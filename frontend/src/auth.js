const STORAGE_KEY = 'jobapp_auth'

export function getAuthState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return null
    }

    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveAuthState(username, password) {
  const token = btoa(`${username}:${password}`)
  const authState = { username, token }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(authState))
  return authState
}

export function clearAuthState() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAuthHeader() {
  const authState = getAuthState()
  return authState?.token ? `Basic ${authState.token}` : ''
}