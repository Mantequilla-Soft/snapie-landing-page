'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AccountRequestModal } from './account-request-modal'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#download', label: 'Download' },
  { href: '#community', label: 'Community' },
  { href: '#faq', label: 'FAQ' },
]

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/branding/logo.png"
              alt="Snapie logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg"
            />
            <span className="text-xl font-bold text-foreground">Snapie</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              variant="outline"
              className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent"
              onClick={() => setModalOpen(true)}
            >
              Get Hive Account
            </Button>
            <Button asChild className="glow-cyan-sm">
              <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                Launch App
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-border/50 bg-background/95 backdrop-blur-lg lg:hidden">
            <div className="flex flex-col gap-4 px-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-muted-foreground transition-colors hover:text-primary"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Button
                  variant="outline"
                  className="w-full border-primary/50 text-primary hover:bg-primary/10 bg-transparent"
                  onClick={() => {
                    setModalOpen(true)
                    setMobileMenuOpen(false)
                  }}
                >
                  Get Hive Account
                </Button>
                <Button asChild className="w-full glow-cyan-sm">
                  <Link href="https://www.snapie.io/" target="_blank" rel="noopener noreferrer">
                    Launch App
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>

      <AccountRequestModal open={modalOpen} onOpenChange={setModalOpen} />
    </>
  )
}
