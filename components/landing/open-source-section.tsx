import Link from 'next/link'
import { Github, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'

const repos = [
  {
    name: 'Hive Snaps Mobile',
    description: 'iOS and Android apps built with React Native',
    href: 'https://github.com/Mantequilla-Soft/hivesnaps',
  },
  {
    name: 'Snapie Web',
    description: 'Next.js web application',
    href: 'https://github.com/Mantequilla-Soft/snapie-io',
  },
]

export function OpenSourceSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Content */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Github className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
              100% <span className="text-primary">Open Source</span>
            </h2>
            <p className="mb-8 max-w-lg text-lg text-muted-foreground">
              Snapie is built in the open. Review our code, contribute features, report bugs, or
              fork and create your own version. Transparency and community collaboration are at our
              core.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              {repos.map((repo) => (
                <Button key={repo.name} variant="outline" asChild className="gap-2 border-primary/50 text-primary hover:bg-primary/10 bg-transparent">
                  <Link href={repo.href} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4" />
                    {repo.name}
                    <ExternalLink className="h-3 w-3" />
                  </Link>
                </Button>
              ))}
            </div>
          </div>

          {/* Repos Cards */}
          <div className="flex flex-1 flex-col gap-4">
            {repos.map((repo) => (
              <Link
                key={repo.name}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex items-center gap-4 rounded-xl p-6 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <Github className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {repo.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{repo.description}</p>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
