import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/app/components/BookingSection';
import HeroSection from '@/app/components/HeroSection';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import CompareIolsClient from './CompareIolsClient';
import { COMPARE_FAQS } from './compareData';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Vivity vs PanOptix Pro vs PureSee (NJ) | Marano Eye Care',
  description:
    'Compare Clareon® Vivity®, PanOptix® Pro & TECNIS PureSee™ side by side—night vision, reading clarity, Medicare baseline & $4,100/eye NJ pricing.',
  keywords: [
    'compare premium cataract lenses nj',
    'vivity vs panoptix pro vs puresee',
    'premium iol comparison nj',
    'clareon vivity vs tecnis puresee',
    'best cataract lens for night driving nj',
    'marano eye care lens options',
  ],
  alternates: {
    canonical: '/compare-premium-iols',
  },
  openGraph: {
    title: 'Compare Premium Cataract Lenses: Vivity vs PanOptix Pro vs PureSee | NJ',
    description:
      'Compare all 3 FDA-approved premium IOLs offered at Marano Eye Care plus the Medicare monofocal baseline. 1-on-1 surgeon guidance & $0 Toric upgrade.',
    url: 'https://premium-iol.maranoeye.com/compare-premium-iols',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/vivity_iol_real.jpg',
        width: 1200,
        height: 630,
        alt: 'Compare Clareon Vivity, PanOptix Pro, and TECNIS PureSee IOLs at Marano Eye Care',
      },
    ],
    locale: 'en_US',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compare Premium Cataract Lenses: Vivity vs PanOptix Pro vs PureSee',
    description:
      'Side-by-side clinical matrix, 60-second lens quiz & honest MD guidance in Livingston, Denville & Newark, NJ.',
    images: ['/assets/images/vivity_iol_real.jpg'],
  },
};

const compareSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/compare-premium-iols#webpage',
    url: 'https://premium-iol.maranoeye.com/compare-premium-iols',
    name: 'Compare Premium Cataract Lenses: Vivity vs. PanOptix Pro vs. PureSee',
    description:
      'Side-by-side clinical comparison of Clareon Vivity, Clareon PanOptix Pro, TECNIS PureSee, and standard Medicare-covered monofocal intraocular lenses at Marano Eye Care in New Jersey.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    lastReviewed: '2026-12-23',
    dateModified: '2026-12-23',
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Active Drivers, Presbyopia Patients',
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
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://premium-iol.maranoeye.com/compare-premium-iols#lens-list',
    name: 'Intraocular Lens Options at Marano Eye Care',
    numberOfItems: 4,
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Clareon Vivity (Non-Diffractive EDOF IOL)',
        url: 'https://premium-iol.maranoeye.com/clareon-vivity',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Clareon PanOptix Pro (Trifocal Diffractive IOL)',
        url: 'https://premium-iol.maranoeye.com/panoptix-pro',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'TECNIS PureSee (Refractive EDOF IOL)',
        url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Standard Monofocal IOL (Medicare-Covered Baseline)',
        url: 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/compare-premium-iols#faq',
    mainEntity: COMPARE_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.schemaAnswer,
      },
    })),
  },
];

export default async function ComparePremiumIolsPage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {compareSchemas.map((schema, index) => (
        <script
          key={`compare-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <HeroSection
          initialReviews={reviews}
          heroTitleLine1="Compare Premium IOLs"
          heroTitleLine2="Vivity vs PanOptix Pro vs PureSee"
          heroDesc="Side-by-side clinical matrix & 60-second lens quiz · $4,100/eye · $0 Toric upgrade · 1-on-1 surgeon guidance"
        />

        <main id="main-content" className="overflow-x-clip">
          <CompareIolsClient />

          <RelatedClinicalGuides currentSlug="compare-premium-iols" />

          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              sectionId="bottom-booking"
              bookingHeadline="Schedule Your 1-on-1 Lens Comparison Exam"
              bookingUrgencyTitle="Expert Care, Not a 10-Minute Clock"
              bookingUrgencyText="Meet 1-on-1 with Matthew Marano Jr., MD or Sherief Raouf, MD for 3D LENSAR ALLY® biometry and candid guidance across Vivity, PanOptix Pro, PureSee, and standard Medicare monofocal lenses. Laser precision & Toric astigmatism correction are included at $0 extra on every premium lens."
            />
          </div>
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
