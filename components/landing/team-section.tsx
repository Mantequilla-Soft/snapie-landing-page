import Link from 'next/link'
import { User, ExternalLink } from 'lucide-react'

const team = [
  {
    name: '@meno',
    role: 'Project Lead',
    href: 'https://peakd.com/@meno',
  },
  {
    name: '@joseamenac',
    role: 'Lead Developer',
    href: 'https://peakd.com/@joseamenac',
  },
  {
    name: '@ankapolo',
    role: 'Community Manager',
    href: 'https://peakd.com/@ankapolo',
  },
]

export function TeamSection() {
  return (
    <section className="bg-secondary/20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Meet the <span className="text-primary">Team</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Developed by Meno and JoseAMenac. Snapie is built with love by a small team passionate
            about decentralization and creator empowerment.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <Link
              key={member.name}
              href={member.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex flex-col items-center rounded-2xl p-8 text-center transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                <User className="h-10 w-10 text-primary" />
              </div>
              <h3 className="mb-1 text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                {member.name}
              </h3>
              <p className="mb-4 text-muted-foreground">{member.role}</p>
              <div className="flex items-center gap-1 text-sm text-primary">
                <span>View on Hive</span>
                <ExternalLink className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
