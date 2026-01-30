import { Navigation } from '@/components/landing/navigation'
import { HeroSection } from '@/components/landing/hero-section'
import { SocialProof } from '@/components/landing/social-proof'
import { FeaturesSection } from '@/components/landing/features-section'
import { HowItWorks } from '@/components/landing/how-it-works'
import { DownloadSection } from '@/components/landing/download-section'
import { CommunityLinks } from '@/components/landing/community-links'
import { OpenSourceSection } from '@/components/landing/open-source-section'
import { TeamSection } from '@/components/landing/team-section'
import { FaqSection } from '@/components/landing/faq-section'
import { Footer } from '@/components/landing/footer'

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Snapie (Hive Snaps)',
    description:
      'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity.',
    applicationCategory: 'SocialNetworkingApplication',
    operatingSystem: ['iOS', 'Android', 'Web'],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    sameAs: [
      'https://www.snapie.io/',
      'https://apps.apple.com/us/app/hive-snaps/id6748106413',
      'https://play.google.com/store/apps/details?id=com.menobass.hivesnaps',
      'https://discord.gg/CgJP7t7nWy',
      'https://github.com/Mantequilla-Soft/hivesnaps',
      'https://github.com/Mantequilla-Soft/snapie-io',
      'https://peakd.com/@snapie',
      'https://www.mantequilla-soft.com/',
      'https://hive.io/',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      ratingCount: '1',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires innerHTML
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main>
        <HeroSection />
        <SocialProof />
        <FeaturesSection />
        <HowItWorks />
        <DownloadSection />
        <CommunityLinks />
        <OpenSourceSection />
        <TeamSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  )
}
