export function stripMediaTags(content: string): string {
  let cleaned = content

  cleaned = cleaned.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '')
  cleaned = cleaned.replace(/<img[^>]*>/gi, '')
  cleaned = cleaned.replace(/<video[^>]*>.*?<\/video>/gi, '')
  cleaned = cleaned.replace(
    /https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/gi,
    '',
  )
  cleaned = cleaned.replace(
    /https?:\/\/(?:www\.)?(?:3speak\.tv|play\.3speak\.tv)\/(?:watch|embed)\?v=[^\s<>"]+/gi,
    '',
  )
  cleaned = cleaned.replace(/https?:\/\/audio\.3speak\.tv\/play\?[^\s<>"]+/gi, '')
  cleaned = cleaned.replace(
    /https?:\/\/[^\s<>"]+\.(?:jpg|jpeg|png|gif|webp|avif|bmp|svg)/gi,
    '',
  )
  cleaned = cleaned.replace(/https?:\/\/[^\s<>"]+\.(?:mp4|webm|ogg|mov|avi|flv|wmv|m4v)/gi, '')
  cleaned = cleaned.replace(/\s+/g, ' ').trim()

  return cleaned
}

export function getPlainTextContent(body: string): string {
  const cleanedBody = stripMediaTags(body)
  let text = cleanedBody

  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  text = text.replace(/^#+\s+/gm, '')
  text = text.replace(/(\*\*|__)(.*?)\1/g, '$2')
  text = text.replace(/(\*|_)(.*?)\1/g, '$2')
  text = text.replace(/<[^>]+>/g, '')
  text = text.replace(/\s+/g, ' ').trim()

  return text
}

export function truncateText(text: string, maxLength: number = 200): string {
  if (text.length <= maxLength) return text
  return `${text.substring(0, maxLength)}...`
}
