import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/app/components/BookingSection';
import HeroSection from '@/app/components/HeroSection';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import VivityPageClient from './VivityPageClient';

export const revalidate = 86400;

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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Clareon Vivity IOL NJ: Night Vision & Outcomes | Marano Eye Care',
    description:
      'X-WAVE™ non-diffractive EDOF clarity for night driving, dashboards & computers. $0 Toric astigmatism upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/vivity_iol_real.jpg'],
  },
};

const vivitySchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/clareon-vivity#webpage',
    url: 'https://premium-iol.maranoeye.com/clareon-vivity',
    name: 'Clareon Vivity IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Alcon Clareon Vivity extended depth of focus intraocular lens, optical physics, defocus curves, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    lastReviewed: '2026-12-24',
    dateModified: '2026-12-24',
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Active Drivers',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'Clareon Vivity Extended Depth of Focus IOL',
      manufacturer: 'Alcon',
      description:
        'Non-diffractive extended depth of focus intraocular lens utilizing X-WAVE wavefront shaping technology for continuous distance and intermediate vision with minimal night glare.',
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
        name: 'Clareon Vivity IOL Guide',
        item: 'https://premium-iol.maranoeye.com/clareon-vivity',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/clareon-vivity#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How does Clareon Vivity differ from a standard monofocal lens?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'A standard Medicare-covered monofocal lens focuses at only one fixed distance, leaving dashboards, computers, and phones blurry without glasses. Clareon Vivity stretches incoming light into one continuous corridor, restoring crisp distance, sharp arm’s-length screen vision, and functional near clarity without adding night glare.',
        },
      },
      {
        '@type': 'Question',
        name: 'Why is Clareon Vivity favored by frequent night drivers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Traditional multifocal lenses split light across concentric rings, which can create starbursts around oncoming headlights. Clareon Vivity uses ring-free X-WAVE™ wavefront shaping, delivering exceptional night clarity (<2% severe halos in FDA clinical trials).',
        },
      },
      {
        '@type': 'Question',
        name: 'Will I still need reading glasses after Clareon Vivity surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Most Vivity patients drive, play golf, cook, work on laptops, and check texts completely glasses-free. Because Vivity prioritizes pristine night contrast over extreme close magnification, lightweight readers (+1.25D to +1.50D) are occasionally used for tiny pill labels or prolonged novel reading in low light.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does Vivity compare to the PanOptix Pro trifocal lens?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PanOptix Pro uses trifocal optics to maximize glasses-free reading of fine print (16 in / 40 cm), paired with mild temporary headlight rings as your brain adapts. Vivity eliminates diffractive rings altogether, trading tiny-print magnification for crystal-clear night driving comfort.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can Clareon Vivity correct my corneal astigmatism?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric II IOL with LENSAR ALLY® 3D laser iris registration for exact-degree alignment, and include custom Toric correction at $0 extra upgrade fee.',
        },
      },
      {
        '@type': 'Question',
        name: 'What does Medicare cover, and what is out of pocket?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Medicare Part B and commercial plans cover your core cataract procedure, surgical center, and anesthesia. Your elective Clareon Vivity package is $4,100 per eye and ALWAYS includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee. 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown are provided upfront.',
        },
      },
      {
        '@type': 'Question',
        name: 'How fast is recovery after Clareon Vivity laser surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The gentle, needle-free procedure takes ~10 minutes under numbing eye drops at Ridgedale Surgery Center in Cedar Knolls. Most patients drive, read screens, and return to everyday routines within 24 to 48 hours.',
        },
      },
    ],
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

        <HeroSection
          initialReviews={reviews}
          heroTitleLine1="Clareon Vivity® EDOF Lens"
          heroTitleLine2="Ring-Free Night Vision · Crystal-Clear Screens"
          heroDesc="Non-diffractive EDOF for pristine night driving · $4,100/eye · $0 Toric upgrade"
        />

        <main id="main-content" className="overflow-x-clip">
          {/* Client Interactive Body Content */}
          <VivityPageClient />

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
