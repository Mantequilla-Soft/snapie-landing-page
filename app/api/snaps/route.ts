import { NextResponse } from 'next/server'

const SNAPIE_COMMUNITY = 'hive-178315'

interface HiveComment {
  author: string
  permlink: string
  body: string
  created: string
  json_metadata: string
  pending_payout_value: string
  total_payout_value: string
  curator_payout_value: string
  active_votes: { voter: string; weight: number; rshares: number }[]
  children: number
  parent_author: string
  parent_permlink: string
  depth: number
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

// Helper to extract image from body or metadata
function extractImage(body: string, jsonMetadata: string): string | undefined {
  // Try to extract from json_metadata first
  try {
    const metadata = JSON.parse(jsonMetadata || '{}')
    if (metadata.image && metadata.image.length > 0) {
      return metadata.image[0]
    }
  } catch {
    // Ignore JSON parse errors
  }

  // Try to extract from body (markdown image)
  const imgMatch = body.match(/!\[.*?\]\((https?:\/\/[^\s)]+)\)/)
  if (imgMatch) {
    return imgMatch[1]
  }

  // Try to extract from body (plain URL to image)
  const urlMatch = body.match(/(https?:\/\/[^\s]+\.(?:jpg|jpeg|png|gif|webp))/i)
  if (urlMatch) {
    return urlMatch[1]
  }

  return undefined
}

// Helper to format a comment as a Snap
function formatSnap(comment: HiveComment): Snap {
  const image = extractImage(comment.body, comment.json_metadata)

  // Calculate total payout
  const pendingPayout = parseFloat(comment.pending_payout_value?.replace(' HBD', '') || '0')
  const totalPayout = parseFloat(comment.total_payout_value?.replace(' HBD', '') || '0')
  const curatorPayout = parseFloat(comment.curator_payout_value?.replace(' HBD', '') || '0')
  const payout = pendingPayout + totalPayout + curatorPayout

  // Clean body: remove images and truncate
  const cleanBody = comment.body
    .replace(/!\[.*?\]\(.*?\)/g, '') // Remove markdown images
    .replace(/(https?:\/\/[^\s]+\.(?:jpg|jpeg|png|gif|webp))/gi, '') // Remove image URLs
    .replace(/\n+/g, ' ') // Replace newlines with spaces
    .trim()
    .slice(0, 280)

  return {
    author: comment.author,
    permlink: comment.permlink,
    body: cleanBody,
    created: comment.created,
    image,
    votes: comment.active_votes?.length || 0,
    comments: comment.children || 0,
    payout: payout.toFixed(2),
  }
}

export async function GET() {
  try {
    // First, let's inspect a known Snapie community snap to understand the structure
    const testSnapResponse = await fetch('https://api.hive.blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'bridge.get_post',
        params: {
          author: 'selfhelp4trolls',
          permlink: 'snap-1769866223336',
        },
        id: 0,
      }),
    })
    const testSnapData = await testSnapResponse.json()
    console.log('[v0] Example snap structure:', JSON.stringify(testSnapData.result, null, 2))

    // First, get the latest snap containers from the Hive Snaps category
    const containersResponse = await fetch('https://api.hive.blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        jsonrpc: '2.0',
        method: 'bridge.get_account_posts',
        params: {
          sort: 'posts',
          account: 'peak.snaps',
          limit: 5,
        },
        id: 1,
      }),
    })

    const containersData = await containersResponse.json()

    if (containersData.error) {
      console.error('Hive API error fetching containers:', containersData.error)
      return NextResponse.json({ error: 'Failed to fetch snap containers' }, { status: 500 })
    }

    const containers = containersData.result || []
    const allSnaps: Snap[] = []

    // For each container, fetch its comments (the actual snaps)
    for (const container of containers) {
      if (!container.permlink.startsWith('snap-container-')) continue

      const discussionResponse = await fetch('https://api.hive.blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jsonrpc: '2.0',
          method: 'bridge.get_discussion',
          params: {
            author: container.author,
            permlink: container.permlink,
          },
          id: 2,
        }),
      })

      const discussionData = await discussionResponse.json()

      if (discussionData.error) {
        console.error('Error fetching discussion:', discussionData.error)
        continue
      }

      const discussion = discussionData.result || {}

      // Get all comments from the discussion
      for (const key of Object.keys(discussion)) {
        const comment: HiveComment = discussion[key]

        // Skip the container post itself
        if (comment.depth === 0) continue

        // Only include snaps (comments with permlink starting with "snap-")
        if (!comment.permlink.startsWith('snap-')) continue

        // Filter by Snapie community - check if the community tag is in metadata
        try {
          const metadata = JSON.parse(comment.json_metadata || '{}')
          const community = metadata.community || comment.category

          // Only include snaps from the Snapie community
          if (community === SNAPIE_COMMUNITY || comment.category === SNAPIE_COMMUNITY) {
            allSnaps.push(formatSnap(comment))
          }
        } catch {
          // If we can't parse metadata, check category directly
          if (comment.category === SNAPIE_COMMUNITY) {
            allSnaps.push(formatSnap(comment))
          }
        }
      }
    }

    // Sort by created date (newest first) and limit to 12
    const sortedSnaps = allSnaps
      .sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime())
      .slice(0, 12)

    return NextResponse.json({ snaps: sortedSnaps })
  } catch (error) {
    console.error('Error fetching snaps:', error)
    return NextResponse.json({ error: 'Failed to fetch snaps' }, { status: 500 })
  }
}
