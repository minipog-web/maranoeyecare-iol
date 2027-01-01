import React from 'react';
import type { Metadata } from 'next';
import LocalOfficeLanding from '@/components/LocalOfficeLanding';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { LIVINGSTON_OFFICE } from '@/lib/local-offices';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await fetchGoogleReviewsSummary();

  return {
    title: LIVINGSTON_OFFICE.metaTitle,
    description: `${LIVINGSTON_OFFICE.metaDescription} ${reviews.ratingFormatted}★ (${reviews.displayCount} Google reviews).`,
    keywords: LIVINGSTON_OFFICE.keywords,
    alternates: {
      canonical: `/${LIVINGSTON_OFFICE.slug}`,
    },
    openGraph: {
      title: LIVINGSTON_OFFICE.metaTitle,
      description: LIVINGSTON_OFFICE.metaDescription,
      url: `https://premium-iol.maranoeye.com/${LIVINGSTON_OFFICE.slug}`,
      siteName: 'Marano Eye Care',
      images: [
        {
          url: '/assets/images/vivity_hero.jpg',
          width: 1200,
          height: 630,
          alt: 'Laser Cataract Surgery & Premium IOLs in Livingston, NJ — Marano Eye Care',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: LIVINGSTON_OFFICE.metaTitle,
      description: LIVINGSTON_OFFICE.metaDescription,
      images: ['/assets/images/vivity_hero.jpg'],
    },
    other: {
      'article:modified_time': '2027-01-01T00:00:00Z',
      'llm-summary': `Marano Eye Care Livingston, NJ (${LIVINGSTON_OFFICE.fullAddress}; ${LIVINGSTON_OFFICE.phoneDisplay}): 1-on-1 laser cataract surgery evaluations and follow-ups with Matthew Marano Jr., MD & Sherief Raouf, MD (${reviews.ratingFormatted}★, ${reviews.displayCount} Google reviews). Serves Livingston, Short Hills, Millburn, West Orange, Summit, Florham Park & Roseland. Surgery at Ridgedale Surgery Center (Cedar Knolls, NJ); $4,100/eye all-inclusive premium IOLs (Vivity, PanOptix Pro, PureSee) with LENSAR ALLY® laser & $0 Toric included.`,
    },
  };
}

export default async function LivingstonCataractSurgeryPage() {
  const reviews = await fetchGoogleReviewsSummary();
  return <LocalOfficeLanding office={LIVINGSTON_OFFICE} reviews={reviews} />;
}
