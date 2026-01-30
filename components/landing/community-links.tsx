import React from "react"
import Link from 'next/link'
import Image from 'next/image'
import { BookOpen } from 'lucide-react'

// Custom SVG Icons
function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  )
}

function HiveIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6.076 1.637a.103.103 0 0 0-.09.05L.014 11.95a.102.102 0 0 0 0 .104l6.039 10.26c.04.068.14.068.18 0l5.972-10.262a.102.102 0 0 0-.002-.104L6.166 1.687a.103.103 0 0 0-.09-.05zm2.863 0a.103.103 0 0 0-.09.154l5.186 8.967a.105.105 0 0 0 .09.053h3.117c.08 0 .13-.088.09-.157l-5.186-8.966a.104.104 0 0 0-.09-.051H8.94zm5.891 0a.102.102 0 0 0-.088.154L20.656 12l-5.914 10.209a.102.102 0 0 0 .088.154h3.123a.1.1 0 0 0 .088-.05l5.945-10.262a.1.1 0 0 0 0-.102L18.041 1.688a.1.1 0 0 0-.088-.051H14.83zm-.79 11.7a.1.1 0 0 0-.089.052l-5.101 8.82c-.04.069.01.154.09.154h3.117a.104.104 0 0 0 .09-.05l5.1-8.82a.103.103 0 0 0-.09-.155h-3.118z" />
    </svg>
  )
}

function ButterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2zm-1 9H5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1z" />
      <rect x="6" y="11" width="4" height="2" rx="0.5" />
      <rect x="11" y="11" width="3" height="2" rx="0.5" />
    </svg>
  )
}

function SnapieIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/branding/logo.png"
      alt="Snapie"
      width={24}
      height={24}
      className={className}
    />
  )
}

type IconComponent = React.ComponentType<{ className?: string }>

interface CommunityLink {
  icon: IconComponent
  title: string
  description: string
  href: string
  isImage?: boolean
}

const communityLinks: CommunityLink[] = [
  {
    icon: DiscordIcon,
    title: 'Discord',
    description: 'Chat with the community',
    href: 'https://discord.gg/CgJP7t7nWy',
  },
  {
    icon: HiveIcon,
    title: 'Hive Profile',
    description: 'Follow @snapie on Hive',
    href: 'https://peakd.com/@snapie',
  },
  {
    icon: HiveIcon,
    title: 'Hive Community',
    description: 'Join our Hive community',
    href: 'https://peakd.com/c/hive-178315/',
  },
  {
    icon: SnapieIcon,
    title: 'Browse Snaps',
    description: 'See all snaps on PeakD',
    href: 'https://peakd.com/c/hive-178315/snaps',
    isImage: true,
  },
  {
    icon: HiveIcon,
    title: 'Hive Blockchain',
    description: 'Learn about Hive',
    href: 'https://hive.io/',
  },
  {
    icon: BookOpen,
    title: 'Hive Social Apps',
    description: 'Explore the ecosystem',
    href: 'https://hive.io/en/eco/?t=social',
  },
  {
    icon: ButterIcon,
    title: 'Mantequilla-Soft',
    description: 'Meet the team',
    href: 'https://www.mantequilla-soft.com/',
  },
]

export function CommunityLinks() {
  return (
    <section id="community" className="bg-secondary/20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Join the <span className="text-primary">Community</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Connect with creators, get support, and stay updated on the latest Snapie news.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {communityLinks.map((link) => (
            <Link
              key={link.title}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                {link.isImage ? (
                  <link.icon className="h-6 w-6 rounded" />
                ) : (
                  <link.icon className="h-6 w-6 text-primary" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {link.title}
                </h3>
                <p className="text-sm text-muted-foreground">{link.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
