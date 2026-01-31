import Image from 'next/image'
import { Heart, MessageCircle, DollarSign } from 'lucide-react'
import type { HivePost } from '@/types/hive'
import { extractPrimaryMedia } from '@/services/utils/mediaExtractor'
import { getPlainTextContent, truncateText } from '@/services/utils/snapUtils'
import { calculatePayout } from '@/services/utils/payoutCalculator'

interface SnapCardProps {
  snap: HivePost
}

export function SnapCard({ snap }: SnapCardProps) {
  const media = extractPrimaryMedia(snap.body, snap.json_metadata)
  const textContent = getPlainTextContent(snap.body)
  const previewText = truncateText(textContent, 200)
  const avatarUrl = `https://images.hive.blog/u/${snap.author}/avatar/original`
  const snapUrl = `https://peakd.com/@${snap.author}/${snap.permlink}`

  const date = new Date(snap.created)
  const formattedDate = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  const payout = calculatePayout(snap)
  const threeSpeakSrc =
    media?.type === '3speak' && media.threeSpeakId
      ? (() => {
          try {
            const baseUrl = media.url.includes('3speak.tv')
              ? media.url
              : `https://play.3speak.tv/watch?v=${media.threeSpeakId}`
            const url = new URL(baseUrl)
            if (!url.searchParams.has('layout')) {
              url.searchParams.set('layout', 'desktop')
            }
            if (!url.searchParams.has('mode')) {
              url.searchParams.set('mode', 'iframe')
            }
            return url.toString()
          } catch {
            return `https://play.3speak.tv/watch?v=${media.threeSpeakId}&mode=iframe&layout=desktop`
          }
        })()
      : null
  const audioSrc =
    media?.type === 'audio'
      ? (() => {
          if (media.audioId) {
            return `https://audio.3speak.tv/play?a=${media.audioId}&mode=compact&iframe=1`
          }
          if (media.audioCid) {
            return `https://audio.3speak.tv/play?cid=${media.audioCid}&mode=compact&iframe=1`
          }
          return media.url
        })()
      : null

  return (
    <a
      href={snapUrl}
      target="_blank"
      rel="noreferrer"
      className="glass-card group mb-5 block break-inside-avoid rounded-2xl border border-border/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={avatarUrl}
            alt={`@${snap.author}`}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold text-foreground">@{snap.author}</p>
            <p className="text-xs text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
      </div>

      {media && (
        <div className="mb-4 overflow-hidden rounded-xl border border-border/60 bg-background/40">
          {media.type === 'video' && (
            <video
              src={media.url}
              controls
              className="h-auto w-full object-cover"
              preload="metadata"
            />
          )}

          {media.type === 'youtube' && media.youtubeId && (
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute left-0 top-0 h-full w-full"
                src={`https://www.youtube.com/embed/${media.youtubeId}`}
                title="YouTube video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}

          {media.type === '3speak' && media.threeSpeakId && (
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute left-0 top-0 h-full w-full"
                src={threeSpeakSrc ?? undefined}
                title="3Speak video"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
                scrolling="no"
              />
            </div>
          )}

          {media.type === 'audio' && audioSrc && (
            <iframe
              className="h-[120px] w-full"
              src={audioSrc}
              title="3Speak audio"
              frameBorder="0"
              allow="autoplay"
              scrolling="no"
            />
          )}

          {media.type === 'image' && (
            <img
              src={media.url}
              alt="Snap media"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          )}
        </div>
      )}

      {previewText && (
        <p className="mb-4 text-sm leading-relaxed text-foreground/90">{previewText}</p>
      )}

      <div className="flex items-center gap-4 border-t border-border/60 pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Heart className="h-3.5 w-3.5 text-primary/80" />
          {snap.net_votes || 0}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="h-3.5 w-3.5 text-primary/80" />
          {snap.children || 0}
        </span>
        <span className="flex items-center gap-1 text-primary">
          <DollarSign className="h-3.5 w-3.5" />
          {payout.toFixed(2)}
        </span>
      </div>
    </a>
  )
}
