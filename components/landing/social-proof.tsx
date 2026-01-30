import { Globe, Code2, Users, Smartphone } from 'lucide-react'

const proofItems = [
  {
    icon: Globe,
    title: 'Built on Hive',
    description: 'Leveraging the fast, feeless Hive blockchain',
  },
  {
    icon: Code2,
    title: 'Open Source',
    description: 'Transparent code, community-driven development',
  },
  {
    icon: Users,
    title: 'Community Driven',
    description: 'Built by creators, for creators',
  },
  {
    icon: Smartphone,
    title: 'Web + Mobile',
    description: 'Available on iOS, Android, and Web',
  },
]

export function SocialProof() {
  return (
    <section className="border-y border-border/50 bg-secondary/30 py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {proofItems.map((item) => (
            <div key={item.title} className="flex flex-col items-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <item.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-1 font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
