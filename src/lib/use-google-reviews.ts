'use client';

import { useEffect, useState } from 'react';
import { FALLBACK_GOOGLE_REVIEWS, type GoogleReviewsSummary } from '@/lib/google-reviews';

const SESSION_CACHE_KEY = 'mec_google_reviews_v1';
const CLIENT_CACHE_TTL_MS = 60 * 60 * 1000;

let memorySummary: GoogleReviewsSummary | null = null;
let inflightPromise: Promise<GoogleReviewsSummary> | null = null;
const subscribers = new Set<(summary: GoogleReviewsSummary) => void>();

function readCachedSummary(): GoogleReviewsSummary | null {
  try {
    const raw = window.sessionStorage.getItem(SESSION_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt?: number; data?: GoogleReviewsSummary };
    if (!parsed?.savedAt || !parsed?.data || Date.now() - parsed.savedAt > CLIENT_CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function fetchReviewsClient(): Promise<GoogleReviewsSummary> {
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetch('/api/google-reviews', { method: 'GET' })
    .then(async (res) => {
      if (!res.ok) return FALLBACK_GOOGLE_REVIEWS;
      const data = (await res.json()) as GoogleReviewsSummary;
      if (!data || typeof data.reviewCount !== 'number' || !data.ratingFormatted) {
        return FALLBACK_GOOGLE_REVIEWS;
      }
      if (data.isLive) {
        try {
          window.sessionStorage.setItem(
            SESSION_CACHE_KEY,
            JSON.stringify({ savedAt: Date.now(), data })
          );
        } catch {
          // Ignore storage quota / privacy mode errors
        }
      }
      return data;
    })
    .catch(() => FALLBACK_GOOGLE_REVIEWS)
    .finally(() => {
      inflightPromise = null;
    });
  return inflightPromise;
}

export function useGoogleReviews(initialSummary?: GoogleReviewsSummary): GoogleReviewsSummary {
  const [summary, setSummary] = useState<GoogleReviewsSummary>(
    initialSummary ?? FALLBACK_GOOGLE_REVIEWS
  );

  useEffect(() => {
    subscribers.add(setSummary);
    const removeSub = () => void subscribers.delete(setSummary);
    const cached = readCachedSummary();
    const existing = initialSummary?.isLive
      ? initialSummary
      : memorySummary?.isLive
        ? memorySummary
        : cached?.isLive
          ? cached
          : null;

    if (existing) {
      memorySummary = existing;
      setSummary(existing);
      return removeSub;
    }

    let cancelled = false;
    const runFetch = () => {
      void fetchReviewsClient().then((next) => {
        if (!cancelled && next.isLive) {
          memorySummary = next;
          subscribers.forEach((cb) => cb(next));
        }
      });
    };

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const idleId = w.requestIdleCallback?.(runFetch, { timeout: 2000 });
    const timerId = idleId === undefined ? window.setTimeout(runFetch, 1500) : undefined;

    return () => {
      cancelled = true;
      removeSub();
      if (idleId !== undefined) w.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [initialSummary]);

  return summary;
}
