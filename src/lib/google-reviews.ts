export type GoogleReviewOfficeId = 'livingston' | 'denville' | 'newark';

export interface GoogleReviewOfficeSummary {
  id: GoogleReviewOfficeId;
  city: string;
  placeId: string;
  rating: number;
  reviewCount: number;
  googleMapsUri?: string;
}

export interface GoogleReviewsSummary {
  rating: number;
  ratingFormatted: string;
  reviewCount: number;
  displayCount: string;
  isLive: boolean;
  updatedAt: string | null;
  offices: GoogleReviewOfficeSummary[];
}

export const FALLBACK_GOOGLE_REVIEWS: GoogleReviewsSummary = {
  rating: 4.9,
  ratingFormatted: '4.9',
  reviewCount: 700,
  displayCount: '700+',
  isLive: false,
  updatedAt: null,
  offices: [],
};

export const PRACTICE_GOOGLE_LOCATIONS = [
  {
    id: 'livingston' as const,
    city: 'Livingston',
    envKey: 'GOOGLE_PLACE_ID_LIVINGSTON' as const,
    textQuery: 'Marano Eye Care 200 South Orange Ave Suite 209 Livingston NJ 07039',
  },
  {
    id: 'denville' as const,
    city: 'Denville',
    envKey: 'GOOGLE_PLACE_ID_DENVILLE' as const,
    textQuery: 'Marano Eye Care 16 Pocono Rd Suite 301 Denville NJ 07834',
  },
  {
    id: 'newark' as const,
    city: 'Newark',
    envKey: 'GOOGLE_PLACE_ID_NEWARK' as const,
    textQuery: 'Marano Eye Care 306 Martin L. King Blvd Newark NJ 07102',
  },
] as const;
