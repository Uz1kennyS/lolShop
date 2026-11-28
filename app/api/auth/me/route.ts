import { NextResponse } from 'next/server'
import { withAuth } from '@/lib/auth'

export const GET = withAuth(async user => {
  return NextResponse.json(
    {
      success: true,
      user,
    },
    { status: 200 }
  )
})
