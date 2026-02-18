import { NextRequest, NextResponse } from "next/server"

async function verifyTokenEdge(token: string, secret: string): Promise<boolean> {
  const lastDot = token.lastIndexOf(".")
  if (lastDot === -1) return false
  const payload = token.slice(0, lastDot)
  const signature = token.slice(lastDot + 1)

  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  )
  const sig = await crypto.subtle.sign("HMAC", key, encoder.encode(payload))
  const hex = Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("")

  return hex === signature
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Only protect /admin/* routes, but not /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const cookie = req.cookies.get("admin-session")
    const secret = process.env.ADMIN_SESSION_SECRET || "fallback-secret-change-me-now"

    if (!cookie || !(await verifyTokenEdge(cookie.value, secret))) {
      const loginUrl = new URL("/admin/login", req.url)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
