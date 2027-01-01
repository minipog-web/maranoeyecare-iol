import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingSection from '@/app/components/BookingSection';
import HeroSection from '@/app/components/HeroSection';
import StickyCTABar from '@/app/components/StickyCTABar';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import PanOptixPageClient from './PanOptixPageClient';

export const revalidate = 86400;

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
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alcon PanOptix Pro Trifocal IOL NJ | Marano Eye Care',
    description:
      'ENLIGHTEN® NXT 94% light utilization for glasses-free reading, screens & driving. $0 Toric upgrade at Marano Eye Care NJ.',
    images: ['/assets/images/panoptix_iol_real.jpg'],
  },
};

const panoptixSchemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': 'https://premium-iol.maranoeye.com/panoptix-pro#webpage',
    url: 'https://premium-iol.maranoeye.com/panoptix-pro',
    name: 'Clareon PanOptix Pro Trifocal IOL Clinical Guide & Outcomes | Marano Eye Care NJ',
    description:
      'Detailed clinical overview of the Alcon Clareon PanOptix Pro trifocal intraocular lens, ENLIGHTEN NXT optical design, 94% light utilization, and 3-way comparisons.',
    isPartOf: { '@id': 'https://premium-iol.maranoeye.com/#website' },
    lastReviewed: '2026-12-24',
    dateModified: '2026-12-24',
    reviewedBy: [
      { '@id': 'https://premium-iol.maranoeye.com/#dr-marano' },
      { '@id': 'https://premium-iol.maranoeye.com/#dr-raouf' },
    ],
    medicalAudience: {
      '@type': 'MedicalAudience',
      audienceType: 'Cataract Patients, Presbyopia Patients, Avid Readers, Active Professionals',
    },
    about: {
      '@type': 'MedicalDevice',
      name: 'Clareon PanOptix Pro Trifocal IOL',
      manufacturer: 'Alcon',
      description:
        'Trifocal intraocular lens utilizing proprietary ENLIGHTEN NXT optical technology delivering 94% light utilization and dedicated focal peaks at natural reading distance (16 in / 40 cm), arm’s-length screen distance (24 in / 60 cm), and far distance for high spectacle independence.',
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
        name: 'Clareon PanOptix Pro IOL Guide',
        item: 'https://premium-iol.maranoeye.com/panoptix-pro',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': 'https://premium-iol.maranoeye.com/panoptix-pro#faq',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What makes Clareon PanOptix Pro unique among trifocal lenses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Older trifocals placed screen focus at an awkward 32-inch (80 cm) reach. PanOptix Pro uses ENLIGHTEN® NXT optics (94% light utilization, 50% less scatter than original PanOptix) tuned for natural arm’s-length screen distance (24 in / 60 cm), natural reading distance (16 in / 40 cm), and crisp 20/20 distance.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the difference between Alcon PanOptix and PanOptix Pro?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PanOptix Pro is the next-generation upgrade on Alcon’s Clareon® platform. Using ENLIGHTEN® NXT optics, it delivers 94% light utilization and 50% less light scatter than the original PanOptix trifocal while maintaining the same reading (16 in / 40 cm), screen (24 in / 60 cm), and distance focal points.',
        },
      },
      {
        '@type': 'Question',
        name: 'Will I be able to read books, menus, and phones without glasses?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. PanOptix Pro delivers the highest reading independence among FDA-approved IOLs. Over 91% of patients in global meta-analyses achieved complete freedom from glasses across books, menus, labels, and phones (registry data primarily reflects the original PanOptix platform while Pro studies mature).',
        },
      },
      {
        '@type': 'Question',
        name: 'What is neuroadaptation, and how quickly do night halos fade?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Because trifocal optics present near, screen, and distance focus simultaneously, your visual cortex takes 2 to 8 weeks to tune out subtle background rings around headlights. Most patients find night halos mild and effortlessly filtered within weeks.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does PanOptix Pro correct astigmatism without an extra Toric fee?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf align the Clareon PanOptix Toric IOL using LENSAR ALLY® 3D laser iris registration, and include custom Toric correction at $0 extra upgrade fee.',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I choose between PanOptix Pro and Clareon Vivity?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Choose PanOptix Pro if retiring reading glasses for novels, menus, and fine print (16 in / 40 cm) is your #1 goal. Choose Clareon Vivity if you prefer ring-free, crystal-clear night highway vision and don’t mind occasional readers for tiny print.',
        },
      },
      {
        '@type': 'Question',
        name: 'Can a cataract return, or will my PanOptix Pro prescription ever shift?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Never. Your clouded biological lens is permanently replaced with Alcon’s 0.0-glistening Clareon® acrylic, an optical polymer that never yellows, clouds, or shifts power for the rest of your life.',
        },
      },
      {
        '@type': 'Question',
        name: 'What does Medicare cover, and what is out of pocket?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia. Your elective PanOptix Pro package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown before surgery.',
        },
      },
      {
        '@type': 'Question',
        name: 'How fast is recovery after PanOptix Pro laser surgery?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Performed in ~10 minutes under gentle numbing drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients see vivid brightness within 24 to 48 hours and resume normal daily routines the next day.',
        },
      },
    ],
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

        <HeroSection
          initialReviews={reviews}
          heroTitleLine1="Clareon PanOptix® Pro Trifocal"
          heroTitleLine2="94% Light Utilization · Glasses-Free Reading"
          heroDesc="Trifocal IOL for reading, screens & distance · $4,100/eye · $0 Toric upgrade · LENSAR ALLY® 3D laser included"
        />

        <main id="main-content" className="overflow-x-clip">
          {/* Client Interactive Body Content */}
          <PanOptixPageClient />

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
