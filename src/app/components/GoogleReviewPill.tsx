'use client';

import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { updateUrlHash } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';
import { useGoogleReviews } from '@/lib/use-google-reviews';

export function GoogleGIcon({ className = 'w-3 h-3 shrink-0' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

interface GoogleReviewPillProps {
  initialSummary?: GoogleReviewsSummary;
  className?: string;
}

export default function GoogleReviewPill({
  initialSummary,
  className = '',
}: GoogleReviewPillProps) {
  const reviews = useGoogleReviews(initialSummary);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('testimonials');
    if (target) {
      e.preventDefault();
      smoothScrollToElement('testimonials');
      updateUrlHash('testimonials');
    } else {
      try {
        sessionStorage.setItem('pending-scroll-hash', 'testimonials');
      } catch {
        // Ignore storage restrictions
      }
    }
    trackEvent({
      action: 'hero_google_reviews_click',
      category: 'Engagement',
      label: `Hero Google Reviews (${reviews.ratingFormatted} / ${reviews.displayCount})`,
    });
  };

  return (
    <Link
      href="/#testimonials"
      onClick={handleClick}
      aria-label={`Rated ${reviews.ratingFormatted} out of 5 stars across ${reviews.displayCount} Google reviews — Read patient stories`}
      className={`group relative inline-flex max-w-full flex-nowrap items-center justify-center gap-1.5 sm:gap-2 min-h-[34px] px-2.5 sm:px-3 py-1.5 rounded-full bg-gradient-to-r from-[#151a28]/95 via-[#101420]/95 to-[#0c0f18]/95 hover:from-[#1b2234] hover:via-[#141a29] hover:to-[#0f131f] border border-primary/40 hover:border-primary/70 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)] hover:shadow-[inset_0_1px_0_rgba(255,245,220,0.34),0_10px_24px_rgba(0,0,0,0.6),0_0_20px_rgba(197,160,89,0.16)] transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[0.5px] active:translate-y-0 touch-manipulation after:content-[''] after:absolute after:-inset-y-2 after:inset-x-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none ${className}`.trim()}
    >
      <span className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-white/[0.07] border border-white/[0.14] flex items-center justify-center shrink-0">
        <GoogleGIcon className="w-[10px] h-[10px] sm:w-[11px] sm:h-[11px] shrink-0" />
      </span>

      <span className="inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap">
        <span className="text-[11.5px] sm:text-[13px] font-extrabold tracking-tight text-white tabular-nums">
          {reviews.ratingFormatted}
        </span>
        <span className="inline-flex items-center gap-[1px]" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Icon
              key={i}
              name="StarIcon"
              variant="solid"
              size={10}
              className="text-primary shrink-0 sm:w-3 sm:h-3"
            />
          ))}
        </span>
      </span>

      <span className="w-[1px] h-3 bg-primary/30 shrink-0" aria-hidden="true" />

      <span className="text-[11.5px] sm:text-[13px] font-semibold tracking-[0.01em] text-[#F6E6C4]/95 tabular-nums whitespace-nowrap">
        <strong className="font-bold text-white">{reviews.displayCount}</strong>{' '}
        <span className="hidden xs:inline">Google </span>Reviews
      </span>

      <span
        className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity duration-300 ${
          reviews.isLive
            ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.85)] opacity-100'
            : 'bg-emerald-400/70 opacity-75'
        }`}
        aria-hidden="true"
      />

      <Icon
        name="ChevronRightIcon"
        size={12}
        className="text-primary/75 group-hover:text-[#F6E6C4] group-hover:translate-x-0.5 transition-[transform,color] duration-300 shrink-0 -ml-0.5"
      />
    </Link>
  );
}
