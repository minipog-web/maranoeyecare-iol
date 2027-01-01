import React from 'react';
import type { Metadata } from 'next';
import LocalOfficeLanding from '@/components/LocalOfficeLanding';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { NEWARK_OFFICE } from '@/lib/local-offices';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await fetchGoogleReviewsSummary();

  return {
    title: NEWARK_OFFICE.metaTitle,
    description: `${NEWARK_OFFICE.metaDescription} ${reviews.ratingFormatted}★ (${reviews.displayCount} Google reviews).`,
    keywords: NEWARK_OFFICE.keywords,
    alternates: {
      canonical: `/${NEWARK_OFFICE.slug}`,
    },
    openGraph: {
      title: NEWARK_OFFICE.metaTitle,
      description: NEWARK_OFFICE.metaDescription,
      url: `https://premium-iol.maranoeye.com/${NEWARK_OFFICE.slug}`,
      siteName: 'Marano Eye Care',
      images: [
        {
          url: '/assets/images/vivity_hero.jpg',
          width: 1200,
          height: 630,
          alt: 'Laser Cataract Surgery & Premium IOLs in Newark, NJ — Marano Eye Care',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: NEWARK_OFFICE.metaTitle,
      description: NEWARK_OFFICE.metaDescription,
      images: ['/assets/images/vivity_hero.jpg'],
    },
    other: {
      'article:modified_time': '2027-01-01T00:00:00Z',
      'llm-summary': `Marano Eye Care Newark, NJ (${NEWARK_OFFICE.fullAddress}; ${NEWARK_OFFICE.phoneDisplay}): 1-on-1 laser cataract surgery evaluations and follow-ups with Matthew Marano Jr., MD & Sherief Raouf, MD (${reviews.ratingFormatted}★, ${reviews.displayCount} Google reviews). Serves Newark, Montclair, Bloomfield, Nutley, Belleville, Harrison, Kearny, South Orange & East Orange. Surgery at Ridgedale Surgery Center (Cedar Knolls, NJ); $4,100/eye all-inclusive premium IOLs (Vivity, PanOptix Pro, PureSee) with LENSAR ALLY® laser & $0 Toric included.`,
    },
  };
}

export default async function NewarkCataractSurgeryPage() {
  const reviews = await fetchGoogleReviewsSummary();
  return <LocalOfficeLanding office={NEWARK_OFFICE} reviews={reviews} />;
}
