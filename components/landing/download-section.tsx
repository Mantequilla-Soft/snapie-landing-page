import Image from 'next/image'
import Link from 'next/link'
import { Apple, Play, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DownloadSection() {
  return (
    <section id="download" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Mobile Mockup */}
          <div className="relative flex flex-1 items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />
              <Image
                src="/branding/mascot-mobile.png"
                alt="Snapie mascot with crystal wings standing and holding a smartphone"
                width={450}
                height={450}
                className="relative drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              Take <span className="text-primary">Snapie</span> Anywhere
            </h2>
            <p className="mb-8 max-w-lg text-lg text-muted-foreground">
              Download Hive Snaps on your favorite platform. Create, share, and earn rewards on the
              go with our native mobile apps or use the web version from any browser.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Button size="lg" asChild className="gap-2">
                <Link
                  href="https://apps.apple.com/us/app/hive-snaps/id6748106413"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Apple className="h-5 w-5" />
                  App Store
                </Link>
              </Button>
              <Button size="lg" asChild className="gap-2">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.menobass.hivesnaps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Play className="h-5 w-5" />
                  Google Play
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="gap-2 border-primary/50 text-primary hover:bg-primary/10 bg-transparent">
                <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                  <Globe className="h-5 w-5" />
                  Web App
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
