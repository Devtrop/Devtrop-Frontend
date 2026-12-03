import type { Metadata } from 'next'
import { PageShell } from '@/components/shared/layout/PageShell'
import { CaseStudies } from '@/components/home/CaseStudies'
import { WorkingAgreement } from '@/components/home/WorkingAgreement'
import { SITE_CONFIG } from '@/data/site'
import { WORK_CONTENT } from '@/data/work'

export const metadata: Metadata = {
  title: 'Work — Live Builds & Case Studies',
  description:
    'Live builds from Devtrop: Sohozogita charity donation platform and Careproff BD organic food e-commerce store. Every claim links to a production site you can open right now.',
  keywords: [
    // Portfolio intent
    'Devtrop portfolio',
    'Devtrop case studies',
    'Devtrop projects',
    'web development case study',
    'software engineering portfolio',
    // Case study names
    'Sohozogita donation platform Bangladesh',
    'Careproff BD organic food e-commerce',
    // Technical keywords from the builds
    'Next.js e-commerce portfolio',
    'SSLCommerz payment integration',
    'charity donation platform Next.js',
    'organic food store Bangladesh',
    'bKash Nagad payment gateway',
    'Cloudinary Next.js portfolio',
    // Social proof signals
    'live production web apps portfolio',
    'real web development projects Bangladesh',
    'full-stack engineering portfolio',
  ],
  alternates: {
    canonical: `${SITE_CONFIG.url}/work`,
  },
  openGraph: {
    title: 'Real Builds, Running in Production — Devtrop',
    description:
      'Sohozogita: charity donation platform connecting donors with relief campaigns in Bangladesh. Careproff BD: organic food e-commerce store with pure ghee, honey, and natural staples. Both live in production.',
    url: `${SITE_CONFIG.url}/work`,
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'Devtrop Live Builds' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Real Builds, Running in Production — Devtrop',
    description:
      'Sohozogita: charity donation platform. Careproff BD: organic food e-commerce store. Both live in production.',
    images: ['/og-default.png'],
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.url },
    { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_CONFIG.url}/work` },
  ],
}

// CollectionPage + ItemList: tells search engines this is a curated portfolio
// of production builds, each linking to a live, indexable case study page.
const collectionPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_CONFIG.url}/work`,
  url: `${SITE_CONFIG.url}/work`,
  name: 'Work — Live Builds & Case Studies',
  description:
    'Live builds from Devtrop: Sohozogita charity donation platform and Careproff BD organic food e-commerce store. Every claim links to a production site you can open right now.',
  isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: WORK_CONTENT.builds.length,
    itemListElement: WORK_CONTENT.builds.map((build, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_CONFIG.url}/work/${build.slug}`,
      name: build.title,
      description: build.outcome,
    })),
  },
}

export default function WorkPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageJsonLd) }}
      />
      <CaseStudies />
      <WorkingAgreement />
    </PageShell>
  )
}

