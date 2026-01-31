import type { MediaInfo } from '@/types/hive'

type MetadataRecord = Record<string, unknown>

function parseMetadata(metadata?: string | MetadataRecord | null): MetadataRecord | null {
  if (!metadata) return null
  if (typeof metadata === 'string') {
    try {
      return JSON.parse(metadata) as MetadataRecord
    } catch {
      return null
    }
  }
  if (typeof metadata === 'object') return metadata
  return null
}

function extractMetadataMedia(metadata?: string | MetadataRecord | null): MediaInfo | null {
  const parsed = parseMetadata(metadata)
  if (!parsed) return null

  const imageField = parsed.image
  const images = Array.isArray(imageField)
    ? imageField
    : typeof imageField === 'string'
      ? [imageField]
      : []

  const firstImage = images.find((url) => typeof url === 'string' && url.startsWith('http'))
  if (typeof firstImage === 'string') {
    return { type: 'image', url: firstImage }
  }

  const videoField = parsed.video
  if (videoField && typeof videoField === 'object') {
    const url = (videoField as { url?: unknown }).url
    if (typeof url === 'string') {
      const threeSpeakId = extractThreeSpeakId(url)
      if (threeSpeakId) {
        return { type: '3speak', url, threeSpeakId }
      }
      const youtubeId = extractYouTubeId(url)
      if (youtubeId) {
        return { type: 'youtube', url, youtubeId }
      }
      if (extractDirectVideoUrls(url).length > 0) {
        return { type: 'video', url }
      }
    }
  }

  return null
}

export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?.*v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
  ]

  for (const pattern of patterns) {
    const match = url.match(pattern)
    if (match?.[1]) return match[1]
  }

  return null
}

export function extractHtmlVideos(content: string): string[] {
  const videoTagPattern = /<video[^>]+src=["']([^"']+)["']/gi
  const matches: string[] = []
  let match

  while ((match = videoTagPattern.exec(content)) !== null) {
    matches.push(match[1])
  }

  return matches
}

export function extractDirectVideoUrls(content: string): string[] {
  const videoUrlPattern = /https?:\/\/[^\s<>"]+\.(?:mp4|webm|ogg|mov|avi|flv|wmv|m4v)/gi
  return content.match(videoUrlPattern) || []
}

export function extractDirectImageUrls(content: string): string[] {
  const imageUrlPattern = /https?:\/\/[^\s<>"]+\.(?:jpg|jpeg|png|gif|webp|avif|bmp|svg)/gi
  return content.match(imageUrlPattern) || []
}

export function extractYouTubeUrls(content: string): string[] {
  const youtubePattern =
    /https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/gi
  const matches: string[] = []
  let match

  while ((match = youtubePattern.exec(content)) !== null) {
    matches.push(match[0])
  }

  return matches
}

export function extractThreeSpeakId(url: string): string | null {
  const pattern =
    /https?:\/\/(?:www\.)?(?:3speak\.tv|play\.3speak\.tv)\/(?:watch|embed)\?v=([^&\s]+)/i
  const match = url.match(pattern)
  if (!match?.[1]) return null

  let id = match[1]
  try {
    id = decodeURIComponent(id)
  } catch {
    // ignore decode errors
  }

  return id.replace(/^@/, '')
}

export function extractThreeSpeakUrls(content: string): string[] {
  const pattern =
    /https?:\/\/(?:www\.)?(?:3speak\.tv|play\.3speak\.tv)\/(?:watch|embed)\?v=[^\s<>"]+/gi
  return content.match(pattern) || []
}

export function extractAudioUrls(content: string): string[] {
  const pattern = /https?:\/\/audio\.3speak\.tv\/play\?[^\s<>"]+/gi
  return content.match(pattern) || []
}

export function extractAudioParams(url: string): { audioId?: string; audioCid?: string } {
  try {
    const parsed = new URL(url)
    const audioId = parsed.searchParams.get('a') || undefined
    const audioCid = parsed.searchParams.get('cid') || undefined
    return { audioId, audioCid }
  } catch {
    return {}
  }
}

export function extractMarkdownImages(content: string): string[] {
  const markdownImagePattern = /!\[([^\]]*)\]\(([^)]+)\)/g
  const matches: string[] = []
  let match

  while ((match = markdownImagePattern.exec(content)) !== null) {
    matches.push(match[2])
  }

  return matches
}

export function extractHtmlImages(content: string): string[] {
  const imgTagPattern = /<img[^>]+src=["']([^"']+)["']/gi
  const matches: string[] = []
  let match

  while ((match = imgTagPattern.exec(content)) !== null) {
    matches.push(match[1])
  }

  return matches
}

export function extractPrimaryMedia(
  body: string,
  metadata?: string | MetadataRecord | null,
): MediaInfo | null {
  if (!body) return null

  const htmlVideos = extractHtmlVideos(body)
  if (htmlVideos.length > 0) {
    return { type: 'video', url: htmlVideos[0] }
  }

  const directVideos = extractDirectVideoUrls(body)
  if (directVideos.length > 0) {
    return { type: 'video', url: directVideos[0] }
  }

  const threeSpeakUrls = extractThreeSpeakUrls(body)
  if (threeSpeakUrls.length > 0) {
    const threeSpeakId = extractThreeSpeakId(threeSpeakUrls[0])
    if (threeSpeakId) {
      return { type: '3speak', url: threeSpeakUrls[0], threeSpeakId }
    }
  }

  const audioUrls = extractAudioUrls(body)
  if (audioUrls.length > 0) {
    const { audioId, audioCid } = extractAudioParams(audioUrls[0])
    if (audioId || audioCid) {
      return { type: 'audio', url: audioUrls[0], audioId, audioCid }
    }
  }

  const youtubeUrls = extractYouTubeUrls(body)
  if (youtubeUrls.length > 0) {
    const youtubeId = extractYouTubeId(youtubeUrls[0])
    if (youtubeId) {
      return { type: 'youtube', url: youtubeUrls[0], youtubeId }
    }
  }

  const markdownImages = extractMarkdownImages(body)
  if (markdownImages.length > 0) {
    return { type: 'image', url: markdownImages[0] }
  }

  const htmlImages = extractHtmlImages(body)
  if (htmlImages.length > 0) {
    return { type: 'image', url: htmlImages[0] }
  }

  const directImages = extractDirectImageUrls(body)
  if (directImages.length > 0) {
    return { type: 'image', url: directImages[0] }
  }

  const metadataMedia = extractMetadataMedia(metadata)
  if (metadataMedia) {
    return metadataMedia
  }

  return null
}
