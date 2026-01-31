'use client'

import { useEffect, useRef, useState } from 'react'
import type { HivePost } from '@/types/hive'
import { SnapCard } from '@/components/landing/snap-card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function TrendingSnaps() {
  const getPageSize = () => {
    if (typeof window === 'undefined') return 15
    if (window.innerWidth >= 1280) return 15
    if (window.innerWidth >= 768) return 10
    return 5
  }

  const [snaps, setSnaps] = useState<HivePost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pageSize, setPageSize] = useState(15)
  const [visibleCount, setVisibleCount] = useState(15)
  const [revealStart, setRevealStart] = useState(0)
  const [isRevealing, setIsRevealing] = useState(false)
  const revealTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    let mounted = true

    const fetchSnaps = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch('/api/trending-snaps?minSnaps=20&maxSnaps=50')
        if (!response.ok) {
          throw new Error('Failed to fetch trending snaps')
        }

        const data = (await response.json()) as { snaps?: HivePost[] }
        if (mounted) {
          const nextSnaps = data.snaps ?? []
          const nextPageSize = getPageSize()
          setSnaps(nextSnaps)
          setPageSize(nextPageSize)
          setVisibleCount(Math.min(nextPageSize, nextSnaps.length))
          setRevealStart(0)
          setIsRevealing(false)
        }
      } catch (err) {
        if (mounted) {
          setError('Failed to load trending snaps. Please try again later.')
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    fetchSnaps()

    return () => {
      mounted = false
      if (revealTimeoutRef.current) {
        window.clearTimeout(revealTimeoutRef.current)
      }
    }
  }, [])

  return (
    <section id="trending" className="relative py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="gradient-radial absolute inset-0" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary/70">Trending</p>
          <h2 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
            What the community is loving right now
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Live snaps ranked by payout value from the latest Hive containers.
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-destructive/40 bg-destructive/10 px-6 py-10 text-center text-sm text-destructive-foreground">
            {error}
          </div>
        )}

        {!loading && !error && snaps.length > 0 && (
          <>
            <div className="columns-1 gap-6 md:columns-2 xl:columns-3">
              {snaps.slice(0, visibleCount).map((snap, index) => (
                <div
                  key={`${snap.author}-${snap.permlink}`}
                  className={cn(
                    isRevealing && index >= revealStart
                      ? 'animate-in fade-in slide-in-from-bottom-2'
                      : null,
                  )}
                >
                  <SnapCard snap={snap} />
                </div>
              ))}
            </div>

            {visibleCount < snaps.length && (
              <div className="mt-10 flex justify-center">
                <Button
                  variant="outline"
                  className="border-primary/50 bg-transparent text-primary hover:bg-primary/10 hover:text-primary"
                  onClick={() => {
                    const nextCount = Math.min(visibleCount + pageSize, snaps.length)
                    setRevealStart(visibleCount)
                    setIsRevealing(true)
                    setVisibleCount(nextCount)
                    if (revealTimeoutRef.current) {
                      window.clearTimeout(revealTimeoutRef.current)
                    }
                    revealTimeoutRef.current = window.setTimeout(() => {
                      setIsRevealing(false)
                    }, 450)
                  }}
                  disabled={isRevealing}
                >
                  {isRevealing ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
                      Loading
                    </span>
                  ) : (
                    'Show more'
                  )}
                </Button>
              </div>
            )}
          </>
        )}

        {!loading && !error && snaps.length === 0 && (
          <div className="rounded-2xl border border-border/60 bg-card/40 px-6 py-10 text-center text-sm text-muted-foreground">
            No snaps available right now. Check back soon.
          </div>
        )}
      </div>
    </section>
  )
}
