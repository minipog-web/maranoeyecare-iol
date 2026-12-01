import { NextResponse } from 'next/server';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';

export const revalidate = 86400;

export async function GET() {
  const summary = await fetchGoogleReviewsSummary();

  return NextResponse.json(summary, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
    },
  });
}
