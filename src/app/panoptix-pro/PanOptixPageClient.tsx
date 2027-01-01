'use client';

import LensGuideTemplate from '@/components/lens-guide/LensGuideTemplate';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';

export default function PanOptixPageClient({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
}) {
  return <LensGuideTemplate lensKey="panoptix" initialReviews={initialReviews} />;
}
