import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { LENS_PAGE_CONFIGS } from '@/lib/lens-pages-data';
import PureSeePageClient from './PureSeePageClient';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

export const revalidate = 86400;

const pureseeConfig = LENS_PAGE_CONFIGS.puresee;
const pureseeSchemaData = pureseeConfig.seoSchema;
const pureseeFaqs = pureseeConfig.faqs.items;

export const metadata: Metadata = {
  title: 'TECNIS PureSee EDOF Lens NJ: Outcomes & Cost | Marano Eye',
  description:
    'TECNIS PureSee™ EDOF lens in NJ ($4,100/eye): night driving clarity without diffractive rings, vs. Vivity & PanOptix Pro, plus $0 Toric upgrade.',
  keywords: [
    'tecnis puresee nj',
    'puresee iol cataract surgery nj',
    'tecnis puresee vs vivity',
    'purely refractive edof iol',
    'tecnis puresee night driving',
    'zero contrast warning iol',
    'marano eye care puresee',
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
    canonical: '/tecnis-puresee',
  },
  openGraph: {
    title: 'TECNIS PureSee EDOF Lens NJ: Outcomes & Cost | Marano Eye',
    description:
      'Explore TECNIS PureSee™, the purely refractive EDOF lens with zero diffractive rings and zero FDA contrast warning, with Dr. Marano & Dr. Raouf in NJ.',
    url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/puresee_iol_real.jpg',
        width: 1200,
        height: 630,
        alt: 'TECNIS PureSee Pure Refractive Extended Depth of Focus IOL',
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
    title: 'TECNIS PureSee EDOF Lens NJ: Outcomes & Cost | Marano Eye',
    description:
      'Purely refractive EDOF optics with Abbe 55 clarity, zero diffractive rings & $0 Toric upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/puresee_iol_real.jpg'],
  },
  other: {
    'article:modified_time': '2027-01-01T00:00:00Z',
    'llm-summary': pureseeSchemaData.llmSummary,
  },
};

const pureseeSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/tecnis-puresee#webpage',
    url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
    inLanguage: 'en-US',
    name: 'TECNIS PureSee IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Johnson & Johnson TECNIS PureSee refractive extended depth of focus intraocular lens, optical physics, contrast sensitivity, risks, prior LASIK screening, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    publisher: { '@id': 'https://premium-iol.maranoeye.com/#medical-business' },
    datePublished: pureseeSchemaData.datePublished,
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
      url: 'https://premium-iol.maranoeye.com/assets/images/puresee_iol_real.jpg',
    },
    citation: pureseeSchemaData.citations,
    mentions: pureseeSchemaData.mentions,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', '[data-speakable="summary"]', '[data-speakable="scorecard"]'],
    },
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Night Drivers, Computer Professionals',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'TECNIS PureSee Refractive Extended Depth of Focus IOL',
      identifier: pureseeSchemaData.fdaPma,
      manufacturer: { '@type': 'Organization', name: pureseeSchemaData.manufacturer },
      description:
        'Purely refractive extended depth of focus intraocular lens providing uninterrupted continuous vision from distance to intermediate with ~100% light utilization and zero FDA contrast sensitivity loss warning.',
    },
    mainEntity: {
      '@type': 'Offer',
      name: 'TECNIS PureSee Premium Lens Package',
      description:
        'All-inclusive per-eye elective package including LENSAR ALLY 3D robotic laser and custom Toric II astigmatism correction at $0 extra fee.',
      price: '4100',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      areaServed: { '@type': 'State', name: 'New Jersey' },
      url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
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
        name: 'TECNIS PureSee IOL Guide',
        item: 'https://premium-iol.maranoeye.com/tecnis-puresee',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/tecnis-puresee#faq',
    mainEntity: pureseeFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.schemaAnswer,
      },
    })),
  },
];

export default async function TecnisPureSeePage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {pureseeSchemas.map((schema, index) => (
        <script
          key={`puresee-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          <PureSeePageClient initialReviews={reviews} />

          {/* Hub-and-Spoke Internal Link Mesh */}
          <RelatedClinicalGuides currentSlug="tecnis-puresee" />

          {/* Dedicated Booking Section with PureSee Pre-Selected */}
          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              sectionId="bottom-booking"
              preselectedLens="puresee"
              bookingHeadline="Schedule Your TECNIS PureSee™ Consultation"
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
