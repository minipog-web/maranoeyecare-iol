import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import CataractEducationClient from './CataractEducationClient';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

export const revalidate = 86400;

export const metadata: Metadata = {
  title: '5 Stages of Cataracts & Permanent IOLs | Marano Eye Care NJ',
  description:
    'Learn how cataracts form across 5 stages, why new glasses stop working, and how 10-minute laser acrylic IOL replacement restores permanent clarity in NJ.',
  keywords: [
    'stages of cataracts',
    'can cataracts grow back after surgery',
    'when to have cataract surgery',
    'nuclear sclerosis yellowing cataract',
    'permanent acrylic intraocular lens',
    'cataract evaluation livingston denville newark nj',
  ],
  alternates: {
    canonical: '/cataract-education',
  },
  openGraph: {
    title: '5 Stages of Cataracts & Permanent IOLs | Marano Eye Care NJ',
    description:
      'Explore the 5 stages of cataract progression and discover why biocompatible acrylic IOL replacement is a permanent lens replacement with Dr. Marano & Dr. Raouf.',
    url: 'https://premium-iol.maranoeye.com/cataract-education',
    siteName: 'Marano Eye Care',
    images: [
      {
        url: '/assets/images/vivity_hero.jpg',
        width: 1200,
        height: 630,
        alt: '5 Stages of Cataracts & Permanent Acrylic IOL Replacement at Marano Eye Care NJ',
      },
    ],
    locale: 'en_US',
    type: 'article',
    modifiedTime: '2027-01-01T00:00:00Z',
  },
  twitter: {
    card: 'summary_large_image',
    title: '5 Stages of Cataracts & Permanent IOLs | Marano Eye Care NJ',
    description:
      'Interactive 5-stage cataract progression guide and permanent acrylic IOL science from Marano Eye Care NJ.',
    images: ['/assets/images/vivity_hero.jpg'],
  },
  other: {
    'article:modified_time': '2027-01-01T00:00:00Z',
    'llm-summary':
      'Clinical guide from Marano Eye Care NJ (Matthew Marano Jr., MD & Sherief Raouf, MD) on how cataracts progress across 5 stages, why stronger glasses stop working, and why biocompatible acrylic IOL replacement is permanent and never forms a cataract again. If secondary capsule haze (PCO) occurs, a painless 60-second office YAG laser clears it permanently.',
  },
};

const cataractSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/cataract-education#webpage',
    url: 'https://premium-iol.maranoeye.com/cataract-education',
    name: '5 Stages of Cataracts & Why Lens Replacement Is Permanent | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of cataract pathophysiology, crystallin protein breakdown, nuclear sclerosis stages, and permanent intraocular lens replacement.',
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
      audienceType: 'Cataract Patients, Presbyopia Patients, Caregivers, Aging Adults',
    },
    about: {
      '@type': 'MedicalCondition',
      name: 'Cataract',
      possibleTreatment: [
        {
          '@type': 'MedicalProcedure',
          name: 'Laser-Assisted Cataract Surgery with Permanent Acrylic IOL Implantation',
        },
      ],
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
        name: 'Cataract Education & Lens Permanence',
        item: 'https://premium-iol.maranoeye.com/cataract-education',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/cataract-education#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Can a cataract ever grow back after surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. Your clouded biological lens is completely removed and replaced with medical-grade acrylic that never degrades or forms a cataract. If the thin supporting membrane develops a mild frost months or years later (Posterior Capsule Opacification), a painless 60-second in-office YAG laser clears it permanently.',
        },
      },
      {
        '@type': 'Question',
        name: 'At what stage should I have cataract surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You never need to wait for a cataract to turn dark or "ripe." Modern laser removal is safest and fastest as soon as night glare, low-light reading, or muted colors begin interfering with your daily life, requiring up to 50% less ultrasound energy.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why don’t updated eyeglasses clear my vision anymore?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Glasses only focus light in front of your eye. Once proteins inside your natural lens clump and turn amber-yellow, light physically scatters before reaching the retina, no matter how strong your eyeglass prescription is.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is the cataract surgery procedure painful?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Not at all. We use gentle topical numbing eye drops and light twilight relaxation, with zero needles, zero injections, and zero stitches. The ~10-minute procedure is comfortable and you head home the same morning.',
        },
      },
      {
        '@type': 'Question',
        name: 'What causes cataracts besides aging, and are there different types?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. While natural aging and UV light exposure are the primary drivers, cataracts also fall into three main types—Nuclear Sclerotic (gradual yellowing of the lens center), Cortical (spoke-like wedge opacities causing sun glare and night starbursts), and Posterior Subcapsular (faster-progressing haze at the back center affecting reading and bright light early). Additional risk factors include corticosteroids (oral, inhaled, or eye drops), diabetes, smoking, high nearsightedness (myopia), and prior eye trauma or surgery.',
        },
      },
    ],
  },
];

export default async function CataractEducationPage() {
  const reviews = await fetchGoogleReviewsSummary();

  return (
    <>
      {cataractSchemas.map((schema, index) => (
        <script
          key={`cataract-schema-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          {/* Client Interactive Body Content */}
          <CataractEducationClient />

          {/* Hub-and-Spoke Internal Link Mesh */}
          <RelatedClinicalGuides currentSlug="cataract-education" />

          {/* Dedicated Booking Section */}
          <div id="consultation" className="scroll-mt-24 sm:scroll-mt-28">
            <BookingSection
              bookingHeadline="Schedule Your Comprehensive Cataract Evaluation"
              bookingUrgencyTitle="Gentle LENSAR ALLY® Laser Removal"
              bookingUrgencyText="Treating cataracts before they harden reduces ultrasound energy by up to 50%. Every premium lens package includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee."
            />
          </div>
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
