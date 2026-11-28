import { AUTH_COOKIE_NAME, getCookieOptions } from '@/lib/auth'
import { NextResponse } from 'next/server'

export async function POST() {
  const response = NextResponse.json({ message: 'Logout successful' }, { status: 200 })
  response.cookies.set(AUTH_COOKIE_NAME, '', getCookieOptions(0))
  return response
}
