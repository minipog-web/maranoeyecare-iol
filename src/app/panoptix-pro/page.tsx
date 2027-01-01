import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { LENS_PAGE_CONFIGS } from '@/lib/lens-pages-data';
import PanOptixPageClient from './PanOptixPageClient';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

export const revalidate = 86400;

const panoptixConfig = LENS_PAGE_CONFIGS.panoptix;
const panoptixSchemaData = panoptixConfig.seoSchema;
const panoptixFaqs = panoptixConfig.faqs.items;

export const metadata: Metadata = {
  title: 'Alcon PanOptix Pro Trifocal IOL NJ | Marano Eye Care',
  description:
    'Alcon Clareon® PanOptix® Pro trifocal lens in NJ ($4,100/eye): glasses-free reading, halos & night vision guide, vs. Vivity, and $0 Toric upgrade.',
  keywords: [
    'clareon panoptix pro nj',
    'panoptix pro trifocal iol',
    'panoptix pro vs vivity',
    'panoptix pro 94 light utilization',
    'trifocal cataract lens nj',
    'glasses free cataract surgery nj',
    'marano eye care panoptix',
  ],
  authors: [
    {
      name: 'Matthew Marano Jr., MD',
      url: 'https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md',
    },
    {
      name: 'Sherief Raouf, MD',
      url: 'https://www.maranoeyecare.com/provider/sherief-raouf-md',
    },
  ],
  alternates: {
    canonical: '/panoptix-pro',
  },
  openGraph: {
    title: 'Alcon PanOptix Pro Trifocal IOL NJ | Marano Eye Care',
    description:
      'Explore the Clareon® PanOptix® Pro trifocal lens with Matthew Marano Jr., MD & Sherief Raouf, MD. 94% light utilization for reading (16 in / 40 cm), screens (24 in / 60 cm) & distance.',
    url: 'https://premium-iol.maranoeye.com/panoptix-pro',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/panoptix_iol_real.jpg',
        width: 1200,
        height: 630,
        alt: 'Clareon PanOptix Pro Trifocal IOL with ENLIGHTEN NXT Optical Technology',
      },
    ],
    locale: 'en_US',
    type: 'article',
    publishedTime: '2026-01-15T00:00:00Z',
    modifiedTime: '2027-01-01T00:00:00Z',
    authors: [
      'https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md',
      'https://www.maranoeyecare.com/provider/sherief-raouf-md',
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alcon PanOptix Pro Trifocal IOL NJ | Marano Eye Care',
    description:
      'ENLIGHTEN® NXT 94% light utilization for glasses-free reading, screens & driving. $0 Toric upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/panoptix_iol_real.jpg'],
  },
  other: {
    'article:modified_time': '2027-01-01T00:00:00Z',
    'llm-summary': panoptixSchemaData.llmSummary,
  },
};

const panoptixSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/panoptix-pro#webpage',
    url: 'https://premium-iol.maranoeye.com/panoptix-pro',
    inLanguage: 'en-US',
    name: 'Clareon PanOptix Pro Trifocal IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Alcon Clareon PanOptix Pro trifocal intraocular lens, ENLIGHTEN NXT optical design, 94% light utilization, risks, prior LASIK screening, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    publisher: { '@id': 'https://premium-iol.maranoeye.com/#medical-business' },
    datePublished: panoptixSchemaData.datePublished,
    dateModified: '2027-01-01',
    lastReviewed: '2027-01-01',
    author: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: 'https://premium-iol.maranoeye.com/assets/images/panoptix_iol_real.jpg',
    },
    citation: panoptixSchemaData.citations,
    mentions: panoptixSchemaData.mentions,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-speakable="summary"]', '[data-speakable="scorecard"]'],
    },
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Avid Readers, Active Professionals',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'Clareon PanOptix Pro Trifocal IOL',
      identifier: panoptixSchemaData.fdaPma,
      manufacturer: { '@type': 'Organization', name: panoptixSchemaData.manufacturer },
      description:
        'Trifocal intraocular lens utilizing proprietary ENLIGHTEN NXT optical technology delivering 94% light utilization and dedicated focal peaks at natural reading distance (16 in / 40 cm), arm’s-length screen distance (24 in / 60 cm), and far distance for high spectacle independence.',
    },
    mainEntity: {
      '@type': 'Offer',
      name: 'Clareon PanOptix Pro Premium Lens Package',
      description:
        'All-inclusive per-eye elective package including LENSAR ALLY 3D robotic laser and custom Toric astigmatism correction at $0 extra fee.',
      price: '4100',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      areaServed: { '@type': 'State', name: 'New Jersey' },
      url: 'https://premium-iol.maranoeye.com/panoptix-pro',
      seller: { '@id': 'https://premium-iol.maranoeye.com/#medical-business' },
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://premium-iol.maranoeye.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Compare Premium IOLs',
        item: 'https://premium-iol.maranoeye.com/compare-premium-iols',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Clareon PanOptix Pro IOL Guide',
        item: 'https://premium-iol.maranoeye.com/panoptix-pro',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/panoptix-pro#faq',
    mainEntity: panoptixFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.schemaAnswer,
      },
    })),
  },
];

export default async function ClareonPanOptixPage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {panoptixSchemas.map((schema, index) => (
        <script
          key={`panoptix-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          <PanOptixPageClient initialReviews={reviews} />

          {/* Hub-and-Spoke Internal Link Mesh */}
          <RelatedClinicalGuides currentSlug="panoptix-pro" />

          {/* Dedicated Booking Section with PanOptix Pre-Selected */}
          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              sectionId="bottom-booking"
              preselectedLens="panoptix"
              bookingHeadline="Schedule Your Clareon® PanOptix® Pro Consultation"
              bookingUrgencyTitle="Replaced Once in Your Lifetime"
              bookingUrgencyText="Meet 1-on-1 with Matthew Marano Jr., MD or Sherief Raouf, MD for 3D LENSAR ALLY® biometry, with both the robotic laser and custom Toric astigmatism correction included at $0 extra upgrade fee."
            />
          </div>
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
