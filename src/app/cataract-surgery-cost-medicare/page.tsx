import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import CostMedicareClient from './CostMedicareClient';
import { COST_FAQS } from './costData';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

export const revalidate = 86400;

export const metadata: Metadata = {
  title: 'Cataract Surgery Cost & Medicare NJ (2027) | Marano Eye',
  description:
    'See what Medicare Part B covers vs. out-of-pocket fees in NJ: Robotic Laser + Monofocal ($1,600/eye), Premium IOLs ($4,100/eye) & 0% financing.',
  keywords: [
    'medicare cataract surgery cost breakdown nj',
    'cataract surgery medicare part b coverage',
    'robotic laser cataract surgery out of pocket cost',
    'premium multifocal lens out of pocket medicare',
    'non covered cataract surgery upgrade fees',
    'cataract surgery hsa fsa 0 apr carecredit nj',
    'marano eye care medicare billing',
  ],
  alternates: {
    canonical: '/cataract-surgery-cost-medicare',
  },
  openGraph: {
    title: 'Medicare Cataract Surgery Cost Breakdown & Out-of-Pocket Fees | Marano Eye Care',
    description:
      'See exactly what Medicare Part B covers for core cataract surgery vs. exclusively out-of-pocket fees for Robotic Laser-Assisted surgery and Premium Multifocal lenses.',
    url: 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/vivity_hero.jpg',
        width: 1200,
        height: 630,
        alt: 'Medicare Cataract Surgery Cost Breakdown & Non-Covered Out-of-Pocket Fees at Marano Eye Care',
      },
    ],
    locale: 'en_US',
    type: 'article',
    modifiedTime: '2027-01-01T00:00:00Z',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medicare Cataract Surgery Cost Breakdown & Out-of-Pocket Fees | Marano Eye Care',
    description:
      'Itemized Medicare Part B coverage vs. exclusively out-of-pocket fees for Robotic Laser-Assisted surgery and Premium Multifocal lenses in NJ.',
    images: ['/assets/images/vivity_hero.jpg'],
  },
  other: {
    'article:modified_time': '2027-01-01T00:00:00Z',
    'llm-summary':
      'Marano Eye Care NJ cataract surgery cost & Medicare guide: Medicare Part B covers 80% of core cataract surgery (CPT 66984), Ridgedale Surgery Center facility fee, anesthesia, and baseline monofocal IOL after deductible. Optional out-of-pocket upgrades: $1,600/eye (~$67/mo at 24-mo 0% APR) for LENSAR ALLY® Robotic Laser with standard monofocal, or $4,100/eye (~$171/mo at 24-mo 0% APR) for all-inclusive Clareon Vivity, PanOptix Pro, or TECNIS PureSee with robotic laser & Toric included at $0 extra. 100% HSA/FSA eligible with written quote upfront.',
  },
};

const costMedicareSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare#webpage',
    url: 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
    name: 'Medicare Cataract Surgery Cost Breakdown & Out-of-Pocket Fees NJ | Marano Eye Care',
    description:
      'Itemized Medicare Part B cataract surgery cost breakdown (surgeon, facility, anesthesia, standard equipment, baseline monofocal lens) and non-covered exclusively out-of-pocket fees for Robotic Laser-Assisted Cataract Surgery and Premium Multifocal lenses at Marano Eye Care in New Jersey.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    publisher: { '@id': 'https://premium-iol.maranoeye.com/#medical-business' },
    lastReviewed: '2027-01-01',
    dateModified: '2027-01-01',
    author: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '#faq h2', '#faq h3'],
    },
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Medicare Beneficiaries',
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
        name: 'Medicare Coverage & Cataract Surgery Cost Breakdown',
        item: 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare#faq',
    mainEntity: COST_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.schemaAnswer,
      },
    })),
  },
];

export default async function CataractSurgeryCostMedicarePage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {costMedicareSchemas.map((schema, index) => (
        <script
          key={`cost-medicare-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          <CostMedicareClient initialReviews={reviews} />

          <RelatedClinicalGuides currentSlug="cost-medicare" />

          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              sectionId="bottom-booking"
              initialReviews={reviews}
              bookingHeadline="Verify Your Medicare & Cost Breakdown"
              bookingUrgencyTitle="Itemized Written Cost Summary Before You Schedule"
              bookingUrgencyText="Our surgical coordinators verify your Medicare Part B deductible, Medigap, or commercial plan benefits and provide a separate written breakdown of any out-of-pocket Robotic Laser or Premium Multifocal fees before you pick a surgery date."
            />
          </div>
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
