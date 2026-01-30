import Link from 'next/link'
import { MessageCircle, Users, FileText, AtSign, Layers, Globe, BookOpen } from 'lucide-react'

const communityLinks = [
  {
    icon: MessageCircle,
    title: 'Discord',
    description: 'Chat with the community',
    href: 'https://discord.gg/CgJP7t7nWy',
  },
  {
    icon: AtSign,
    title: 'Hive Profile',
    description: 'Follow @snapie on Hive',
    href: 'https://peakd.com/@snapie',
  },
  {
    icon: Users,
    title: 'Hive Community',
    description: 'Join our Hive community',
    href: 'https://peakd.com/c/hive-178315/',
  },
  {
    icon: FileText,
    title: 'Browse Snaps',
    description: 'See all snaps on PeakD',
    href: 'https://peakd.com/c/hive-178315/snaps',
  },
  {
    icon: Layers,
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
    icon: Globe,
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
                <link.icon className="h-6 w-6 text-primary" />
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
