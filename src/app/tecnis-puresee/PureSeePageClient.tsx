'use client';

import LensGuideTemplate from '@/components/lens-guide/LensGuideTemplate';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';

export default function PureSeePageClient({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
}) {
  return <LensGuideTemplate lensKey="puresee" initialReviews={initialReviews} />;
}
