import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/app/components/BookingSection';
import HeroSection from '@/app/components/HeroSection';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import PureSeePageClient from './PureSeePageClient';

export const revalidate = 86400;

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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TECNIS PureSee EDOF Lens NJ: Outcomes & Cost | Marano Eye',
    description:
      'Purely refractive EDOF optics with Abbe 55 clarity, zero diffractive rings & $0 Toric upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/puresee_iol_real.jpg'],
  },
};

const pureseeSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/tecnis-puresee#webpage',
    url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
    name: 'TECNIS PureSee IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Johnson & Johnson TECNIS PureSee refractive extended depth of focus intraocular lens, optical physics, contrast sensitivity, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    lastReviewed: '2026-12-24',
    dateModified: '2026-12-24',
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Night Drivers, Computer Professionals',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'TECNIS PureSee Refractive Extended Depth of Focus IOL',
      manufacturer: 'Johnson & Johnson MedTech',
      description:
        'Purely refractive extended depth of focus intraocular lens providing uninterrupted continuous vision from distance to intermediate with ~100% light utilization and zero FDA contrast sensitivity loss warning.',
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
        name: 'TECNIS PureSee IOL Guide',
        item: 'https://premium-iol.maranoeye.com/tecnis-puresee',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/tecnis-puresee#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What makes TECNIS PureSee different from other EDOF lenses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Older extended-focus lenses relied on diffractive rings that scatter light. TECNIS PureSee uses smooth, continuous surface refraction to transmit ~100% of incoming light, making it the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does TECNIS PureSee compare to Clareon Vivity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Both are non-diffractive EDOF lenses priced at $4,100 per eye at Marano Eye Care with $0 extra Toric astigmatism upgrade. PureSee uses purely refractive optics with Abbe 55 material (~100% light transmission and no FDA contrast loss warning), while Vivity uses Alcon’s X-WAVE™ plateau on the 0.0-glistening Clareon® platform. Your surgeon recommends the best match based on your night-driving needs, pupil size, and corneal optics.',
        },
      },
      {
        '@type': 'Question',
        name: 'How does night driving feel with TECNIS PureSee?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Because PureSee has zero diffractive rings, its night glare and halo profile matches a standard single-focus monofocal lens, giving you crisp confidence against oncoming headlights and rainy highways.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will I still need reading glasses with TECNIS PureSee?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PureSee delivers sharp 20/20 distance clarity, continuous 20/20–20/25 focus across dashboards and desktop monitors, and reliable near vision for phones and menus. Lightweight readers may occasionally be used for tiny print or prolonged novel reading in low light.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does TECNIS PureSee correct astigmatism at no extra Toric fee?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf pair the TECNIS PureSee Toric II IOL with LENSAR ALLY® 3D laser iris registration for exact rotational stability, included at $0 extra upgrade fee.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is Abbe 55, and why does it improve contrast?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The Abbe number measures how cleanly a lens focuses colors without rainbow fringing (chromatic aberration). PureSee’s proprietary Abbe 55 biomaterial preserves crisp edge contrast and vivid color fidelity in both bright sunlight and dimmed restaurants.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can a cataract return, or will the TECNIS PureSee lens ever cloud?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Never. Your clouded biological lens is permanently replaced with high-purity hydrophobic acrylic that never yellows, ages, or develops a cataract again, locking in stable optical clarity for life.',
        },
      },
      {
        '@type': 'Question',
        name: 'What does Medicare cover, and what is out of pocket?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia. Your elective TECNIS PureSee package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown before surgery.',
        },
      },
      {
        '@type': 'Question',
        name: 'How fast is recovery after TECNIS PureSee laser surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Performed in ~10 minutes under gentle numbing eye drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients drive and return to screens within 24 to 48 hours.',
        },
      },
    ],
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

        <HeroSection
          initialReviews={reviews}
          heroTitleLine1="TECNIS PureSee™ EDOF Lens"
          heroTitleLine2="Zero Diffractive Rings · Pure Refractive Clarity"
          heroDesc="~100% light transmission · no FDA contrast warning · $4,100/eye · $0 Toric upgrade"
        />

        <main id="main-content" className="overflow-x-clip">
          {/* Client Interactive Body Content */}
          <PureSeePageClient />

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
