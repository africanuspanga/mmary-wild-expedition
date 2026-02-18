import { cookies } from "next/headers"
import { createHmac } from "crypto"

const ADMIN_EMAIL = "admin@mmaryexpiditions.co.tz"
const ADMIN_PASSWORD = "MmaryAdmin2024!"
const COOKIE_NAME = "admin-session"

export function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || "fallback-secret-change-me-now"
}

export function signToken(payload: string): string {
  const hmac = createHmac("sha256", getSessionSecret())
  hmac.update(payload)
  return `${payload}.${hmac.digest("hex")}`
}

export function verifyToken(token: string): string | null {
  const lastDot = token.lastIndexOf(".")
  if (lastDot === -1) return null
  const payload = token.slice(0, lastDot)
  const signature = token.slice(lastDot + 1)
  const hmac = createHmac("sha256", getSessionSecret())
  hmac.update(payload)
  if (hmac.digest("hex") !== signature) return null
  return payload
}

export function validateCredentials(email: string, password: string): boolean {
  return email === ADMIN_EMAIL && password === ADMIN_PASSWORD
}

export function getAdminSession(): string | null {
  const cookieStore = cookies()
  const cookie = cookieStore.get(COOKIE_NAME)
  if (!cookie) return null
  return verifyToken(cookie.value)
}

export { COOKIE_NAME }
