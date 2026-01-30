import Link from 'next/link'
import { UserPlus, Edit3, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

const steps = [
  {
    number: '01',
    icon: UserPlus,
    title: 'Log In with Your Hive Account',
    description:
      'Use your existing Hive account or create a new one. Log in securely with your Private Posting Key — your keys are stored only on your device, never on our servers.',
  },
  {
    number: '02',
    icon: Edit3,
    title: 'Share Your First Snap',
    description:
      'Open Snapie, write something creative, add an image, audio, or video if you want, and post. It is that simple.',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Engage & Earn',
    description:
      'Like and comment on other snaps. When people upvote your content, you earn HIVE and HBD rewards.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
            Get Started in <span className="text-primary">3 Steps</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Joining the decentralized content revolution is easier than you think.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="absolute left-1/2 top-16 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-transparent md:block" />
              )}

              <div className="relative flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 ring-4 ring-background">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <span className="mb-2 text-sm font-bold text-primary">{step.number}</span>
                <h3 className="mb-3 text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Hive Account Callout */}
        <div className="mt-16 rounded-2xl border border-primary/30 bg-primary/5 p-8 text-center">
          <h3 className="mb-3 text-xl font-semibold text-foreground">
            New to Hive? Get started for free!
          </h3>
          <p className="mb-6 text-muted-foreground">
            Do not have a Hive account yet? Create one through the official Hive signup portal and
            start sharing content in minutes.
          </p>
          <Button asChild className="glow-cyan-sm">
            <Link href="https://signup.hive.io/" target="_blank" rel="noopener noreferrer">
              Create Hive Account
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
