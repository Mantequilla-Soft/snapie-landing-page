import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink, Shield, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 gradient-radial" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 lg:flex-row lg:gap-8 lg:px-8 lg:py-24">
        {/* Content */}
        <div className="order-2 flex flex-1 flex-col items-center text-center lg:order-1 lg:items-start lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
            <span className="text-sm font-medium text-primary">Community-first social</span>
          </div>

          <h1 className="mb-6 text-balance text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            Short posts,{' '}
            <span className="text-primary glow-text-cyan">real connections</span>
          </h1>

          <p className="mb-8 max-w-xl text-pretty text-lg text-muted-foreground lg:text-xl">
            Snapie is a fresh take on social: share quick updates, photos, and moments, follow
            creators you love, and keep control of your profile and content. Simple, friendly, and
            built for everyday sharing.
          </p>

          {/* CTAs */}
          <div className="mb-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <Button size="lg" asChild className="glow-cyan">
              <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                Open Snapie
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="border-primary/50 text-primary bg-transparent hover:bg-primary/10 hover:text-primary">
              <Link href="#download">
                <Smartphone className="mr-2 h-4 w-4" />
                Get the app
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary/50 text-primary bg-transparent hover:bg-primary/10 hover:text-primary"
            >
              <Link href="https://signup.hive.io/" target="_blank" rel="noopener noreferrer">
                Create free account
              </Link>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 lg:justify-start">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" />
              <span>No ads. No noisy algorithms.</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <svg className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span>Open and transparent</span>
            </div>
          </div>
        </div>

        {/* Mascot Image */}
        <div className="order-1 relative flex flex-1 items-center justify-center lg:order-2">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-primary/20 blur-3xl" />
            <Image
              src="/branding/mascot-hero.png"
              alt="Snapie mascot - a friendly robot with glowing cyan eyes and crystal wings"
              width={500}
              height={500}
              className="relative animate-float drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
