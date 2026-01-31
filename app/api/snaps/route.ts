import { NextResponse } from 'next/server'

interface HivePost {
  author: string
  permlink: string
  title: string
  body: string
  created: string
  json_metadata: string
  pending_payout_value: string
  total_payout_value: string
  curator_payout_value: string
  active_votes: { voter: string; weight: number }[]
  children: number
  category: string
}

interface Snap {
  author: string
  permlink: string
  body: string
  created: string
  image?: string
  votes: number
  comments: number
  payout: string
}

export async function GET() {
  try {
    // Fetch posts from the Snapie community (hive-178315) using the Hive Bridge API
    const response = await fetch('https://api.hive.blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'bridge.get_ranked_posts',
        params: {
          sort: 'created',
          tag: 'hive-178315',
          limit: 20,
        },
        id: 1,
      }),
    })

    const data = await response.json()
    console.log('[v0] Hive API response:', JSON.stringify(data).slice(0, 500))

    if (data.error) {
      console.error('[v0] Hive API error:', data.error)
      return NextResponse.json({ error: 'Failed to fetch snaps' }, { status: 500 })
    }

    const posts: HivePost[] = data.result || []
    console.log('[v0] Total posts fetched:', posts.length)
    console.log('[v0] Post permlinks:', posts.map(p => p.permlink))

    // Filter to only include actual snaps (permlink starts with "snap-")
    const snaps: Snap[] = posts
      .filter((post) => {
        const isSnap = post.permlink.startsWith('snap-')
        console.log('[v0] Post', post.permlink, 'isSnap:', isSnap)
        return isSnap
      })
      .slice(0, 12)
      .map((post) => {
        // Try to extract image from json_metadata
        let image: string | undefined
        try {
          const metadata = JSON.parse(post.json_metadata || '{}')
          if (metadata.image && metadata.image.length > 0) {
            image = metadata.image[0]
          }
        } catch {
          // Ignore JSON parse errors
        }

        // If no image in metadata, try to extract from body
        if (!image) {
          const imgMatch = post.body.match(/!\[.*?\]\((https?:\/\/[^\s)]+)\)/)
          if (imgMatch) {
            image = imgMatch[1]
          }
        }

        // Calculate total payout
        const pendingPayout = parseFloat(post.pending_payout_value?.replace(' HBD', '') || '0')
        const totalPayout = parseFloat(post.total_payout_value?.replace(' HBD', '') || '0')
        const curatorPayout = parseFloat(post.curator_payout_value?.replace(' HBD', '') || '0')
        const payout = pendingPayout + totalPayout + curatorPayout

        return {
          author: post.author,
          permlink: post.permlink,
          body: post.body.replace(/!\[.*?\]\(.*?\)/g, '').trim().slice(0, 280), // Remove images and truncate
          created: post.created,
          image,
          votes: post.active_votes?.length || 0,
          comments: post.children || 0,
          payout: payout.toFixed(2),
        }
      })

    return NextResponse.json({ snaps })
  } catch (error) {
    console.error('Error fetching snaps:', error)
    return NextResponse.json({ error: 'Failed to fetch snaps' }, { status: 500 })
  }
}
