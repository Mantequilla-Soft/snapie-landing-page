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
  const softwareAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Snapie (Hive Snaps)',
    description:
      'Create and share decentralized short content on the Hive blockchain. Earn rewards for your creativity.',
    applicationCategory: 'SocialNetworkingApplication',
    operatingSystem: ['iOS', 'Android', 'Web'],
    url: 'https://www.snapie.io/',
    downloadUrl: [
      'https://apps.apple.com/us/app/hive-snaps/id6748106413',
      'https://play.google.com/store/apps/details?id=com.menobass.hivesnaps',
    ],
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Organization',
      name: 'Mantequilla-Soft',
      url: 'https://www.mantequilla-soft.com/',
    },
    sameAs: [
      'https://www.snapie.io/',
      'https://apps.apple.com/us/app/hive-snaps/id6748106413',
      'https://play.google.com/store/apps/details?id=com.menobass.hivesnaps',
      'https://discord.gg/CgJP7t7nWy',
      'https://github.com/Mantequilla-Soft/hivesnaps',
      'https://github.com/Mantequilla-Soft/snapie-io',
      'https://peakd.com/@snapie',
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5',
      ratingCount: '1',
    },
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Mantequilla-Soft',
    url: 'https://www.mantequilla-soft.com/',
    logo: 'https://www.snapie.io/branding/logo.png',
    sameAs: [
      'https://github.com/Mantequilla-Soft',
      'https://discord.gg/CgJP7t7nWy',
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is Snapie / Hive Snaps?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Snapie (also known as Hive Snaps) is a decentralized short-form content platform built on the Hive blockchain. It allows you to create and share quick posts, images, and thoughts while maintaining full ownership of your content and earning cryptocurrency rewards.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is Hive and why does Snapie use it?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Hive is a fast, feeless, decentralized blockchain designed for social applications. We use Hive because it offers 3-second transaction times, zero transaction fees, true content ownership, and a built-in reward system. Your data cannot be deleted or censored by any central authority.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I earn rewards on Snapie?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'When you post content on Snapie, other users can upvote your snaps. After a 7-day payout window, you receive HIVE and HBD (Hive Backed Dollars) cryptocurrency based on the value of the upvotes. You can also earn curation rewards by upvoting quality content from others.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is Snapie free to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes! Snapie is completely free to use. There are no subscription fees, no hidden costs, and no transaction fees. You just need a Hive account to get started. If you do not have one, you can request a free account through our faucet.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I get a Hive account?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can request a free Hive account through Snapie by clicking the "Request Hive Account" button. Fill out the form and we will help you create an account. Alternatively, you can create an account through other Hive services or purchase one directly.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can I use Snapie on mobile devices?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely! Hive Snaps is available as a native app on both iOS (App Store) and Android (Google Play). You can also access the full web application at snapie.io from any mobile browser.',
        },
      },
    ],
  }

  const jsonLd = {
    softwareAppSchema,
    organizationSchema,
    faqSchema,
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires innerHTML
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires innerHTML
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD requires innerHTML
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
