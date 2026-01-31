import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

function AppStoreIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
    </svg>
  )
}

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
                  <AppStoreIcon className="h-5 w-5" />
                  App Store
                </Link>
              </Button>
              <Button size="lg" asChild className="gap-2">
                <Link
                  href="https://play.google.com/store/apps/details?id=com.menobass.hivesnaps"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GooglePlayIcon className="h-5 w-5" />
                  Google Play
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="gap-2 border-primary/50 bg-transparent text-primary hover:border-primary/70 hover:bg-primary/10 hover:text-primary"
              >
                <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                  <Image
                    src="/branding/logo.png"
                    alt="Snapie"
                    width={20}
                    height={20}
                    className="h-5 w-5 rounded"
                  />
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
