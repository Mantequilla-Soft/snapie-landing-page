import { Toaster } from "@/components/ui/sonner"
import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Snapie (Hive Snaps) — Short Content on Hive',
  description:
    'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity. Available on Web, iOS, and Android.',
  keywords: [
    'Snapie',
    'Hive Snaps',
    'HiveSnaps',
    'Hive blockchain',
    'decentralized social',
    'short content',
    'crypto rewards',
    'Web3 social',
  ],
  authors: [{ name: 'Mantequilla-Soft' }],
  creator: 'Mantequilla-Soft',
  publisher: 'Mantequilla-Soft',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.snapie.io/',
    siteName: 'Snapie',
    title: 'Snapie (Hive Snaps) — Short Content on Hive',
    description:
      'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity. Available on Web, iOS, and Android.',
    images: [
      {
        url: '/branding/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Snapie - Short Content on Hive',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Snapie (Hive Snaps) — Short Content on Hive',
    description:
      'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity.',
    images: ['/branding/og-image.png'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  metadataBase: new URL('https://www.snapie.io'),
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#00D9FF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
