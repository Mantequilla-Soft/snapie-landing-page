'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, MessageCircle, DollarSign, RefreshCw, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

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

function formatTimeAgo(dateString: string): string {
  const date = new Date(dateString + 'Z') // Add Z to treat as UTC
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`
  return date.toLocaleDateString()
}

function SnapCard({ snap }: { snap: Snap }) {
  const avatarUrl = `https://images.hive.blog/u/${snap.author}/avatar/small`
  const snapUrl = `https://peakd.com/hive-178315/@${snap.author}/${snap.permlink}`

  return (
    <Link
      href={snapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card group flex flex-col rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] hover:border-primary/40"
    >
      {/* Author header */}
      <div className="mb-3 flex items-center gap-3">
        <div className="relative h-10 w-10 overflow-hidden rounded-full border border-primary/30">
          <Image
            src={avatarUrl || "/placeholder.svg"}
            alt={`${snap.author}'s avatar`}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="truncate font-medium text-foreground group-hover:text-primary transition-colors">
            @{snap.author}
          </p>
          <p className="text-xs text-muted-foreground">{formatTimeAgo(snap.created)}</p>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Snap content */}
      <div className="flex-1">
        {snap.image && (
          <div className="relative mb-3 aspect-video overflow-hidden rounded-lg bg-secondary/50">
            <Image
              src={snap.image || "/placeholder.svg"}
              alt="Snap image"
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        )}
        <p className="text-sm text-muted-foreground line-clamp-3">
          {snap.body || 'View this snap on PeakD'}
        </p>
      </div>

      {/* Stats footer */}
      <div className="mt-4 flex items-center gap-4 border-t border-border/50 pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Heart className="h-3.5 w-3.5" />
          {snap.votes}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="h-3.5 w-3.5" />
          {snap.comments}
        </span>
        {parseFloat(snap.payout) > 0 && (
          <span className="flex items-center gap-1 text-primary">
            <DollarSign className="h-3.5 w-3.5" />
            {snap.payout}
          </span>
        )}
      </div>
    </Link>
  )
}

function SnapCardSkeleton() {
  return (
    <div className="glass-card flex flex-col rounded-xl p-4 animate-pulse">
      <div className="mb-3 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-secondary" />
        <div className="flex-1">
          <div className="h-4 w-24 rounded bg-secondary mb-1" />
          <div className="h-3 w-16 rounded bg-secondary" />
        </div>
      </div>
      <div className="h-32 rounded-lg bg-secondary mb-3" />
      <div className="h-3 w-full rounded bg-secondary mb-2" />
      <div className="h-3 w-2/3 rounded bg-secondary" />
      <div className="mt-4 flex gap-4 border-t border-border/50 pt-3">
        <div className="h-3 w-12 rounded bg-secondary" />
        <div className="h-3 w-12 rounded bg-secondary" />
      </div>
    </div>
  )
}

export function SnapsFeed() {
  const [snaps, setSnaps] = useState<Snap[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const fetchSnaps = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true)
    else setLoading(true)
    setError(null)

    try {
      console.log('[v0] Fetching snaps from API...')
      const response = await fetch('/api/snaps')
      console.log('[v0] API response status:', response.status)
      const data = await response.json()
      console.log('[v0] API response data:', data)

      if (data.error) {
        throw new Error(data.error)
      }

      console.log('[v0] Snaps received:', data.snaps?.length || 0)
      setSnaps(data.snaps || [])
    } catch (err) {
      setError('Failed to load snaps. Please try again.')
      console.error('[v0] Error fetching snaps:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchSnaps()
    
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => {
      fetchSnaps(true)
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section id="live-snaps" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            <h2 className="mb-2 text-3xl font-bold text-foreground sm:text-4xl">
              Live <span className="text-primary">Snaps</span> Feed
            </h2>
            <p className="text-muted-foreground">
              See what the community is sharing right now on the Hive blockchain
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => fetchSnaps(true)}
              disabled={refreshing}
              className="gap-2 border-primary/50 text-primary bg-transparent hover:bg-primary/10 hover:text-primary"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button size="sm" asChild>
              <Link
                href="https://peakd.com/c/hive-178315/snaps"
                target="_blank"
                rel="noopener noreferrer"
              >
                View All
              </Link>
            </Button>
          </div>
        </div>

        {error && (
          <div className="mb-8 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center text-destructive">
            {error}
            <Button
              variant="link"
              onClick={() => fetchSnaps()}
              className="ml-2 text-destructive underline"
            >
              Try again
            </Button>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <SnapCardSkeleton key={i} />)
            : snaps.map((snap) => (
                <SnapCard key={`${snap.author}-${snap.permlink}`} snap={snap} />
              ))}
        </div>

        {!loading && snaps.length === 0 && !error && (
          <div className="text-center py-12 text-muted-foreground">
            No snaps found. Be the first to post!
          </div>
        )}
      </div>
    </section>
  )
}
