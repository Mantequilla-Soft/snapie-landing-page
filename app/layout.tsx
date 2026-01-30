import React from "react"
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Snapie (Hive Snaps) — Short Content on Hive',
    template: '%s | Snapie',
  },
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
    'decentralized app',
    'dApp',
    'social media',
    'content creation',
    'earn crypto',
  ],
  authors: [{ name: 'Mantequilla-Soft', url: 'https://www.mantequilla-soft.com/' }],
  creator: 'Mantequilla-Soft',
  publisher: 'Mantequilla-Soft',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.snapie.io/',
  },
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
        url: 'https://www.snapie.io/branding/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Snapie - Short Content on Hive Blockchain',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Snapie (Hive Snaps) — Short Content on Hive',
    description:
      'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity.',
    images: ['https://www.snapie.io/branding/og-image.png'],
    creator: '@snapie',
  },
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  metadataBase: new URL('https://www.snapie.io'),
  generator: 'v0.app',
  category: 'technology',
  applicationName: 'Snapie',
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
