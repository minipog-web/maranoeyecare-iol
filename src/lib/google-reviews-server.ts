import { cache } from 'react';
import {
  FALLBACK_GOOGLE_REVIEWS,
  PRACTICE_GOOGLE_LOCATIONS,
  type GoogleReviewOfficeId,
  type GoogleReviewOfficeSummary,
  type GoogleReviewsSummary,
} from '@/lib/google-reviews';

const REVALIDATE = { revalidate: 86400 };
const TIMEOUT_MS = 1800;
const MEMORY_CACHE_TTL_MS = 60 * 60 * 1000;

let cachedSummary: { expiresAt: number; data: GoogleReviewsSummary } | null = null;

interface PlaceRes {
  id?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  place_id?: string;
  user_ratings_total?: number;
  url?: string;
}

type PracticeLoc = (typeof PRACTICE_GOOGLE_LOCATIONS)[number];

function toOffice(
  id: GoogleReviewOfficeId,
  city: string,
  placeId?: string,
  rating?: number,
  reviewCount?: number,
  googleMapsUri?: string
): GoogleReviewOfficeSummary | null {
  if (!placeId || typeof rating !== 'number' || typeof reviewCount !== 'number') return null;
  if (rating <= 0 || reviewCount <= 0) return null;
  return { id, city, placeId, rating, reviewCount, googleMapsUri };
}

async function fetchPlaceNew(apiKey: string, loc: PracticeLoc, placeId: string) {
  const url = placeId
    ? `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`
    : 'https://places.googleapis.com/v1/places:searchText';
  const res = await fetch(url, {
    method: placeId ? 'GET' : 'POST',
    headers: {
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask': placeId
        ? 'id,rating,userRatingCount,googleMapsUri'
        : 'places.id,places.rating,places.userRatingCount,places.googleMapsUri',
      ...(placeId ? {} : { 'Content-Type': 'application/json' }),
    },
    body: placeId
      ? undefined
      : JSON.stringify({
          textQuery: loc.textQuery,
          maxResultCount: 1,
          languageCode: 'en',
          regionCode: 'US',
        }),
    next: REVALIDATE,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Places New HTTP ${res.status}`);
  const data = (await res.json()) as PlaceRes & { places?: PlaceRes[] };
  const p = placeId ? data : data.places?.[0];
  return toOffice(
    loc.id,
    loc.city,
    p?.id || placeId,
    p?.rating,
    p?.userRatingCount,
    p?.googleMapsUri
  );
}

async function fetchPlaceLegacy(apiKey: string, loc: PracticeLoc, placeId: string) {
  const url = placeId
    ? `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(placeId)}&fields=place_id,rating,user_ratings_total,url&key=${encodeURIComponent(apiKey)}`
    : `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(loc.textQuery)}&inputtype=textquery&fields=place_id,rating,user_ratings_total&key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, { next: REVALIDATE, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) return null;
  const data = (await res.json()) as { result?: PlaceRes; candidates?: PlaceRes[] };
  const p = placeId ? data.result : data.candidates?.[0];
  return toOffice(
    loc.id,
    loc.city,
    p?.place_id || placeId,
    p?.rating,
    p?.user_ratings_total,
    p?.url
  );
}

async function resolveOffice(apiKey: string, loc: PracticeLoc) {
  const explicitPlaceId = (process.env[loc.envKey] || '').trim();
  try {
    return await fetchPlaceNew(apiKey, loc, explicitPlaceId);
  } catch {
    try {
      return await fetchPlaceLegacy(apiKey, loc, explicitPlaceId);
    } catch {
      return null;
    }
  }
}

export const fetchGoogleReviewsSummary = cache(async (): Promise<GoogleReviewsSummary> => {
  if (cachedSummary && cachedSummary.expiresAt > Date.now()) {
    return cachedSummary.data;
  }

  const apiKey = (
    process.env.GOOGLE_PLACES_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    ''
  ).trim();
  if (!apiKey) return FALLBACK_GOOGLE_REVIEWS;

  try {
    const settled = await Promise.allSettled(
      PRACTICE_GOOGLE_LOCATIONS.map((loc) => resolveOffice(apiKey, loc))
    );
    const seen = new Set<string>();
    const offices: GoogleReviewOfficeSummary[] = [];
    for (const item of settled) {
      if (item.status !== 'fulfilled' || !item.value || seen.has(item.value.placeId)) continue;
      seen.add(item.value.placeId);
      offices.push(item.value);
    }

    const totalReviews = offices.reduce((sum, o) => sum + o.reviewCount, 0);
    if (offices.length === 0 || totalReviews < FALLBACK_GOOGLE_REVIEWS.reviewCount) {
      cachedSummary = {
        expiresAt: Date.now() + 5 * 60 * 1000,
        data: FALLBACK_GOOGLE_REVIEWS,
      };
      return FALLBACK_GOOGLE_REVIEWS;
    }

    const weightedSum = offices.reduce((sum, o) => sum + o.rating * o.reviewCount, 0);
    const roundedRating = Math.round((weightedSum / totalReviews) * 10) / 10;

    const result: GoogleReviewsSummary = {
      rating: roundedRating,
      ratingFormatted: roundedRating.toFixed(1),
      reviewCount: totalReviews,
      displayCount: totalReviews.toLocaleString('en-US'),
      isLive: true,
      updatedAt: new Date().toISOString(),
      offices,
    };
    cachedSummary = { expiresAt: Date.now() + MEMORY_CACHE_TTL_MS, data: result };
    return result;
  } catch {
    return FALLBACK_GOOGLE_REVIEWS;
  }
});
