import React from 'react';
import type { Metadata } from 'next';
import LocalOfficeLanding from '@/components/LocalOfficeLanding';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import { DENVILLE_OFFICE } from '@/lib/local-offices';

export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await fetchGoogleReviewsSummary();

  return {
    title: DENVILLE_OFFICE.metaTitle,
    description: `${DENVILLE_OFFICE.metaDescription} ${reviews.ratingFormatted}★ (${reviews.displayCount} Google reviews).`,
    keywords: DENVILLE_OFFICE.keywords,
    alternates: {
      canonical: `/${DENVILLE_OFFICE.slug}`,
    },
    openGraph: {
      title: DENVILLE_OFFICE.metaTitle,
      description: DENVILLE_OFFICE.metaDescription,
      url: `https://premium-iol.maranoeye.com/${DENVILLE_OFFICE.slug}`,
      siteName: 'Marano Eye Care',
      images: [
        {
          url: '/assets/images/vivity_hero.jpg',
          width: 1200,
          height: 630,
          alt: 'Laser Cataract Surgery & Premium IOLs in Denville, NJ — Marano Eye Care',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: DENVILLE_OFFICE.metaTitle,
      description: DENVILLE_OFFICE.metaDescription,
      images: ['/assets/images/vivity_hero.jpg'],
    },
  };
}

export default async function DenvilleCataractSurgeryPage() {
  const reviews = await fetchGoogleReviewsSummary();
  return <LocalOfficeLanding office={DENVILLE_OFFICE} reviews={reviews} />;
}
