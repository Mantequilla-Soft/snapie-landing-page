import Link from 'next/link'
import Image from 'next/image'
import { Github, MessageCircle } from 'lucide-react'

const quickLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Download', href: '#download' },
  { label: 'Community', href: '#community' },
  { label: 'FAQ', href: '#faq' },
]

const socialLinks = [
  {
    label: 'Discord',
    href: 'https://discord.gg/CgJP7t7nWy',
    icon: MessageCircle,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Mantequilla-Soft/hivesnaps',
    icon: Github,
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-secondary/30 py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="mb-4 flex items-center gap-2">
              <Image
                src="/branding/logo.png"
                alt="Snapie logo"
                width={40}
                height={40}
                className="h-10 w-10 rounded-lg"
              />
              <span className="text-xl font-bold text-foreground">Snapie</span>
            </Link>
            <p className="max-w-xs text-center text-sm text-muted-foreground md:text-left">
              Short content, real ownership. Built on the Hive blockchain.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="mb-4 font-semibold text-foreground">Quick Links</h4>
            <nav className="flex flex-col items-center gap-2 md:items-start">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="mb-4 font-semibold text-foreground">Connect</h4>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary transition-colors hover:bg-primary/20"
                  aria-label={link.label}
                >
                  <link.icon className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-border/50 pt-8 md:flex-row md:justify-between">
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Snapie. Built by{' '}
            <Link
              href="https://www.mantequilla-soft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Mantequilla-Soft
            </Link>
            .
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
