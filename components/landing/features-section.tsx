import { Zap, Shield, Coins, Camera, Heart, Globe } from 'lucide-react'

const features = [
  {
    icon: Camera,
    title: 'Create Snaps',
    description:
      'Share short-form content with text, images, and more. Express yourself in seconds.',
  },
  {
    icon: Shield,
    title: 'True Ownership',
    description:
      'Your content lives on the blockchain. No central authority can delete or censor it.',
  },
  {
    icon: Coins,
    title: 'Earn Rewards',
    description:
      'Get upvoted by the community and earn HIVE and HBD cryptocurrency for your creativity.',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description:
      'Hive blockchain processes transactions in 3 seconds with zero fees. No waiting, no costs.',
  },
  {
    icon: Heart,
    title: 'Engage & Connect',
    description:
      'Like, comment, and follow other creators. Build genuine connections in a decentralized space.',
  },
  {
    icon: Globe,
    title: 'Cross-Platform',
    description:
      'Access Snapie from any device. Web, iOS, and Android apps keep you connected everywhere.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Why Choose <span className="text-primary">Snapie</span>?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Experience short-form content the way it should be: decentralized, rewarding, and truly
            yours.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
