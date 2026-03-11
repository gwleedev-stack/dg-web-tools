/**
 * API route for toggling favorites
 * SPEC: SPEC-TOOLS-001 Phase 3.4
 */
import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'
import { auth } from '@/lib/auth'
import { toggleFavorite } from '@/lib/actions/favorites'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { toolSlug } = body

    if (!toolSlug) {
      return NextResponse.json({ error: 'Missing toolSlug' }, { status: 400 })
    }

    const result = await toggleFavorite(session.user.id!, toolSlug)

    return NextResponse.json({ success: true, result })
  } catch (error) {
    console.error('Error toggling favorite:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
