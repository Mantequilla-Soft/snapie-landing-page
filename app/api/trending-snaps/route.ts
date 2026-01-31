import { NextResponse } from 'next/server'
import hiveApi from '@/services/hiveApi'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const minSnapsParam = searchParams.get('minSnaps')
  const maxSnapsParam = searchParams.get('maxSnaps')

  const minSnaps = minSnapsParam ? Number(minSnapsParam) : 20
  const maxSnaps = maxSnapsParam ? Number(maxSnapsParam) : 50

  try {
    const snaps = await hiveApi.getTrendingSnaps(minSnaps, maxSnaps)
    return NextResponse.json({ snaps })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    console.error('Trending snaps API failed:', error)
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
