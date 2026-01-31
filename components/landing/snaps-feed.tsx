'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { RefreshCw, Heart, MessageCircle, ExternalLink } from 'lucide-react'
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
  parentAuthor: string
  parentPermlink: string
}

function SnapCard({ snap }: { snap: Snap }) {
  const timeAgo = (date: string) => {
    const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
    if (seconds < 60) return `${seconds}s ago`
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const snapUrl = `https://peakd.com/hive-124838/@${snap.parentAuthor}/${snap.parentPermlink}#@${snap.author}/${snap.permlink}`

  return (
    <Link
      href={snapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-border/50 bg-card/50 p-4 transition-all hover:border-primary/30 hover:bg-card"
    >
      <div className="flex items-start gap-3">
        <Image
          src={`https://images.hive.blog/u/${snap.author}/avatar`}
          alt={snap.author}
          width={40}
          height={40}
          className="rounded-full"
          onError={(e) => {
            e.currentTarget.src = '/placeholder.svg?height=40&width=40'
          }}
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-medium text-foreground">@{snap.author}</span>
            <span className="text-xs text-muted-foreground">{timeAgo(snap.created)}</span>
          </div>
          <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">{snap.body}</p>
          {snap.image && (
            <div className="mt-2 overflow-hidden rounded-lg">
              <Image
                src={snap.image || "/placeholder.svg"}
                alt="Snap image"
                width={300}
                height={200}
                className="h-auto max-h-48 w-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
              />
            </div>
          )}
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Heart className="h-3 w-3" />
              {snap.votes}
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3 w-3" />
              {snap.comments}
            </span>
            {parseFloat(snap.payout) > 0 && (
              <span className="text-primary">${snap.payout}</span>
            )}
            <ExternalLink className="ml-auto h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </Link>
  )
}

function SnapSkeleton() {
  return (
    <div className="rounded-xl border border-border/50 bg-card/50 p-4">
      <div className="flex items-start gap-3">
        <div className="h-10 w-10 animate-pulse rounded-full bg-muted" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          <div className="h-3 w-full animate-pulse rounded bg-muted" />
          <div className="h-3 w-3/4 animate-pulse rounded bg-muted" />
        </div>
      </div>
    </div>
  )
}

export function SnapsFeed() {
  const [snaps, setSnaps] = useState<Snap[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshing, setRefreshing] = useState(false)

  const fetchSnaps = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true)
    } else {
      setLoading(true)
    }
    setError(null)

    try {
      const response = await fetch('/api/snaps')
      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      setSnaps(data.snaps || [])
    } catch (err) {
      setError('Failed to load snaps. Please try again.')
      console.error('Error fetching snaps:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchSnaps()
    // Auto-refresh every 60 seconds
    const interval = setInterval(() => fetchSnaps(true), 60000)
    return () => clearInterval(interval)
  }, [fetchSnaps])

  return (
    <section id="snaps-feed" className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">
              Latest <span className="text-primary">Snaps</span>
            </h2>
            <p className="mt-2 text-muted-foreground">
              See what the community is sharing right now
            </p>
          </div>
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
        </div>

        {error && (
          <div className="mb-8 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center text-destructive">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <SnapSkeleton key={i} />
            ))}
          </div>
        ) : snaps.length === 0 ? (
          <div className="rounded-lg border border-border/50 bg-card/50 p-8 text-center">
            <p className="text-muted-foreground">No snaps found. Be the first to post!</p>
            <Button asChild className="mt-4">
              <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                Create a Snap
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {snaps.map((snap) => (
              <SnapCard key={`${snap.author}-${snap.permlink}`} snap={snap} />
            ))}
          </div>
        )}

        <div className="mt-8 text-center">
          <Button variant="outline" asChild className="border-primary/50 text-primary bg-transparent hover:bg-primary/10 hover:text-primary">
            <Link
              href="https://peakd.com/c/hive-178315/snaps"
              target="_blank"
              rel="noopener noreferrer"
            >
              View All Snaps on PeakD
              <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
