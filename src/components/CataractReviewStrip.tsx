'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { GoogleGIcon } from '@/app/components/GoogleReviewPill';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { useGoogleReviews } from '@/lib/use-google-reviews';

interface CataractReviewQuote {
  quote: string;
  author: string;
  city: string;
  tag: string;
  surgeon: 'Dr. Marano' | 'Dr. Raouf';
  lens: string;
}

const PRICING_QUOTES: CataractReviewQuote[] = [
  {
    quote:
      'Oncoming high beams on Route 24 used to blind me. Dr. Marano recommended Vivity for night contrast—minimal headlight glare, and I can actually read my dash.',
    author: 'Robert D.',
    city: 'Livingston, NJ',
    tag: 'Night Driving',
    surgeon: 'Dr. Marano',
    lens: 'Clareon® Vivity®',
  },
  {
    quote:
      "I kept four pairs of reading glasses stashed between my desk, car, and coat pockets. Since my PanOptix Pro procedure with Dr. Marano, I haven't needed readers once.",
    author: 'James K.',
    city: 'Summit, NJ',
    tag: 'Reading Freedom',
    surgeon: 'Dr. Marano',
    lens: 'PanOptix® Pro',
  },
  {
    quote:
      "Dr. Raouf never rushed my questions and called me back himself after hours. Six months post-op with PanOptix Pro, I'm seeing 20/15 without touching glasses.",
    author: 'Donna S.',
    city: 'Florham Park, NJ',
    tag: '20/15 & No Readers',
    surgeon: 'Dr. Raouf',
    lens: 'PanOptix® Pro',
  },
  {
    quote:
      'Dr. Raouf mapped my cornea with the LENSAR ALLY® laser and recommended PureSee. Street signs are crisp, colors have real depth, and night driving feels effortless.',
    author: 'Marcus L.',
    city: 'Montclair, NJ',
    tag: 'Night Driving Clarity',
    surgeon: 'Dr. Raouf',
    lens: 'TECNIS PureSee™',
  },
];

const BOOKING_QUOTES: CataractReviewQuote[] = [
  {
    quote:
      "We chose PanOptix Pro with Dr. Marano. Now I'm reading recipes on my iPad and driving home after dark—I honestly forget I used to carry readers in every purse.",
    author: 'Patricia W.',
    city: 'Denville, NJ',
    tag: 'Reading & Night Driving',
    surgeon: 'Dr. Marano',
    lens: 'PanOptix® Pro',
  },
  {
    quote:
      "Dr. Raouf spent 40 minutes walking through my scans and said, 'We don't operate until you're 100% ready.' Painless surgery, and my distance and dashboard vision couldn't be sharper.",
    author: 'Thomas B.',
    city: 'Short Hills, NJ',
    tag: 'Zero-Pressure Consult',
    surgeon: 'Dr. Raouf',
    lens: 'Clareon® Vivity®',
  },
  {
    quote:
      'Dr. Raouf monitored my eyes over several visits and never pressured me. After Clareon Vivity, seeing fine detail again without reading glasses felt like getting my life back.',
    author: 'Evelyn C.',
    city: 'Chatham, NJ',
    tag: 'Reading Freedom',
    surgeon: 'Dr. Raouf',
    lens: 'Clareon® Vivity®',
  },
];

interface CataractReviewStripProps {
  variant: 'pricing' | 'booking';
  initialReviews?: GoogleReviewsSummary;
  className?: string;
}

export default function CataractReviewStrip({
  variant,
  initialReviews,
  className = '',
}: CataractReviewStripProps) {
  const reviews = useGoogleReviews(initialReviews);
  const quotes = variant === 'pricing' ? PRICING_QUOTES : BOOKING_QUOTES;
  const gridClass =
    variant === 'pricing'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4'
      : 'grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4';

  return (
    <div className={className} aria-label="Verified cataract patient Google reviews">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-slate-200">
          <span className="w-5 h-5 rounded-full bg-white/[0.07] border border-white/[0.14] flex items-center justify-center shrink-0">
            <GoogleGIcon className="w-3 h-3 shrink-0" />
          </span>
          <strong className="text-white font-extrabold tabular-nums">
            {reviews.ratingFormatted}
          </strong>
          <span className="inline-flex items-center gap-0.5" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Icon
                key={i}
                name="StarIcon"
                variant="solid"
                size={12}
                className="text-primary shrink-0"
              />
            ))}
          </span>
          <span className="text-slate-300">
            <strong className="text-white font-semibold tabular-nums">
              {reviews.displayCount}
            </strong>{' '}
            Verified Google Reviews
          </span>
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
          {variant === 'pricing'
            ? 'What NJ Patients Say About Their Outcome'
            : 'Real Cataract Stories · Dr. Marano & Dr. Raouf'}
        </p>
      </div>

      <div className={`grid ${gridClass} items-stretch`}>
        {quotes.map((item) => (
          <figure
            key={item.author}
            className="luxury-glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between md:hover:-translate-y-0.5 transition-[transform,border-color] duration-300 overflow-hidden"
          >
            <div className="specular-top-light" aria-hidden="true" />
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div
                  role="img"
                  aria-label="5 out of 5 stars"
                  className="inline-flex items-center gap-0.5 shrink-0"
                >
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon
                      key={i}
                      name="StarIcon"
                      variant="solid"
                      size={12}
                      className="text-primary shrink-0"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/25 px-2 py-0.5 rounded-full text-right leading-tight">
                  {item.tag}
                </span>
              </div>

              <blockquote className="text-[13.5px] sm:text-sm text-slate-100 leading-relaxed mb-4">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>

            <figcaption className="pt-3 border-t border-white/[0.07] space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs sm:text-[13px] font-bold text-white">{item.author}</span>
                <span className="text-[11px] text-slate-300 shrink-0">{item.city}</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                  <Icon name="CheckBadgeIcon" size={12} className="text-primary shrink-0" />
                  <span>{item.surgeon}</span>
                </span>
                <span className="text-slate-300 font-medium">{item.lens}</span>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
