import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { LENS_PAGE_CONFIGS } from '@/lib/lens-pages-data';
import VivityPageClient from './VivityPageClient';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

export const revalidate = 86400;

const vivityConfig = LENS_PAGE_CONFIGS.vivity;
const vivitySchemaData = vivityConfig.seoSchema;
const vivityFaqs = vivityConfig.faqs.items;

export const metadata: Metadata = {
  title: 'Clareon Vivity Lens NJ: Night Vision & Cost | Marano Eye',
  description:
    'Alcon Clareon® Vivity® EDOF lens in NJ ($4,100/eye): clear night driving, halos vs. PanOptix, computer vision, and $0 Toric astigmatism upgrade.',
  keywords: [
    'clareon vivity nj',
    'vivity lens cataract surgery nj',
    'clareon vivity night driving halos',
    'vivity vs panoptix vs puresee',
    'clareon vivity toric cost nj',
    'non diffractive edof iol nj',
    'marano eye care vivity',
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
    canonical: '/clareon-vivity',
  },
  openGraph: {
    title: 'Clareon Vivity IOL NJ: Night Vision & Outcomes | Marano Eye Care',
    description:
      'Explore the Clareon® Vivity® non-diffractive EDOF lens. Crystal-clear night vision, crisp intermediate & distance clarity, and $0 Toric upgrade with Dr. Marano & Dr. Raouf.',
    url: 'https://premium-iol.maranoeye.com/clareon-vivity',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/vivity_iol_real.jpg',
        width: 1200,
        height: 630,
        alt: 'Clareon Vivity Non-Diffractive Extended Depth of Focus IOL',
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
    title: 'Clareon Vivity IOL NJ: Night Vision & Outcomes | Marano Eye Care',
    description:
      'X-WAVE™ non-diffractive EDOF clarity for night driving, dashboards & computers. $0 Toric astigmatism upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/vivity_iol_real.jpg'],
  },
  other: {
    'article:modified_time': '2027-01-01T00:00:00Z',
    'llm-summary': vivitySchemaData.llmSummary,
  },
};

const vivitySchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/clareon-vivity#webpage',
    url: 'https://premium-iol.maranoeye.com/clareon-vivity',
    inLanguage: 'en-US',
    name: 'Clareon Vivity IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Alcon Clareon Vivity extended depth of focus intraocular lens, optical physics, risks, FDA mesopic contrast notes, prior LASIK screening, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    publisher: { '@id': 'https://premium-iol.maranoeye.com/#medical-business' },
    datePublished: vivitySchemaData.datePublished,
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
      url: 'https://premium-iol.maranoeye.com/assets/images/vivity_iol_real.jpg',
    },
    citation: vivitySchemaData.citations,
    mentions: vivitySchemaData.mentions,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-speakable="summary"]', '[data-speakable="scorecard"]'],
    },
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Active Drivers',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'Clareon Vivity Extended Depth of Focus IOL',
      identifier: vivitySchemaData.fdaPma,
      manufacturer: { '@type': 'Organization', name: vivitySchemaData.manufacturer },
      description:
        'Non-diffractive extended depth of focus intraocular lens utilizing X-WAVE wavefront shaping technology for continuous distance and intermediate vision with minimal night glare.',
    },
    mainEntity: {
      '@type': 'Offer',
      name: 'Clareon Vivity Premium Lens Package',
      description:
        'All-inclusive per-eye elective package including LENSAR ALLY 3D robotic laser and custom Toric II astigmatism correction at $0 extra fee.',
      price: '4100',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      areaServed: { '@type': 'State', name: 'New Jersey' },
      url: 'https://premium-iol.maranoeye.com/clareon-vivity',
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
        name: 'Clareon Vivity IOL Guide',
        item: 'https://premium-iol.maranoeye.com/clareon-vivity',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/clareon-vivity#faq',
    mainEntity: vivityFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.schemaAnswer,
      },
    })),
  },
];

export default async function ClareonVivityPage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {vivitySchemas.map((schema, index) => (
        <script
          key={`vivity-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          <VivityPageClient initialReviews={reviews} />

          {/* Hub-and-Spoke Internal Link Mesh */}
          <RelatedClinicalGuides currentSlug="clareon-vivity" />

          {/* Dedicated Booking Section with Vivity Pre-Selected */}
          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              sectionId="bottom-booking"
              preselectedLens="vivity"
              bookingHeadline="Schedule Your Clareon® Vivity® Consultation"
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
