import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';

export type GuideSlug =
  | 'clareon-vivity'
  | 'panoptix-pro'
  | 'tecnis-puresee'
  | 'cataract-education'
  | 'cost-medicare'
  | 'compare-premium-iols';

interface GuideItem {
  slug: GuideSlug;
  badge: string;
  title: string;
  summary: string;
  href: string;
  accentClass: string;
}

const GUIDES: GuideItem[] = [
  {
    slug: 'clareon-vivity',
    badge: 'Non-Diffractive EDOF',
    title: 'Clareon® Vivity® Clinical Guide',
    summary:
      'Ring-free X-WAVE™ optics for effortless road-to-dashboard focus and exceptional night clarity (<2% severe halos) [2].',
    href: '/clareon-vivity',
    accentClass: 'border-primary/35 hover:border-primary/70 text-primary',
  },
  {
    slug: 'panoptix-pro',
    badge: 'Full-Range Trifocal',
    title: 'Clareon® PanOptix® Pro Guide',
    summary:
      'ENLIGHTEN® NXT 94% light utilization [5] for crisp reading (16 in / 40 cm), laptop screens (24 in / 60 cm), and highway distance [1].',
    href: '/panoptix-pro',
    accentClass: 'border-purple-400/35 hover:border-purple-400/70 text-purple-300',
  },
  {
    slug: 'tecnis-puresee',
    badge: 'Pure Refractive EDOF',
    title: 'TECNIS PureSee™ Clinical Guide',
    summary:
      'Purely refractive EDOF with Uncompromised Contrast Sensitivity (no FDA contrast loss warning) for dark highways and screens [3].',
    href: '/tecnis-puresee',
    accentClass: 'border-sky-400/35 hover:border-sky-400/70 text-sky-300',
  },
  {
    slug: 'cataract-education',
    badge: 'Pathology & Permanence',
    title: '5 Stages of Cataracts & IOL Guide',
    summary:
      'Why updated glasses fail as natural lenses yellow, and why medical-grade acrylic replacement never clouds again [4, 6].',
    href: '/cataract-education',
    accentClass: 'border-emerald-400/35 hover:border-emerald-400/70 text-emerald-300',
  },
];

interface RelatedClinicalGuidesProps {
  currentSlug?: GuideSlug;
  excludeLensCards?: boolean;
}

export default function RelatedClinicalGuides({
  currentSlug,
  excludeLensCards = false,
}: RelatedClinicalGuidesProps) {
  const related = excludeLensCards
    ? GUIDES.filter((g) => g.slug === 'cataract-education')
    : currentSlug
      ? GUIDES.filter((g) => g.slug !== currentSlug)
      : GUIDES.slice(0, 3);

  return (
    <section
      aria-label="Related Cataract and Intraocular Lens Clinical Guides"
      className="relative py-16 sm:py-20 lg:py-24 border-t border-white/[0.06] bg-[#06080f] overflow-x-clip"
    >
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-1.5">
              Continue Comparing Options
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
              {excludeLensCards
                ? 'Helpful Cataract & Cost Planning Guides'
                : 'Explore Related Clinical IOL & Cataract Guides'}
            </h2>
          </div>
          {currentSlug !== 'compare-premium-iols' && (
            <Link
              href="/compare-premium-iols"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline min-h-[44px] py-2 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary rounded-lg focus-visible:outline-none"
            >
              <span>Compare All 4 Lenses Side-by-Side</span>
              <Icon name="ArrowRightIcon" size={14} />
            </Link>
          )}
        </div>

        <div
          className={`grid gap-5 ${
            excludeLensCards
              ? 'grid-cols-1 md:grid-cols-2'
              : related.length === 4
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {related.map((guide) => (
            <Link
              key={guide.slug}
              href={guide.href}
              className={`group luxury-glass-card rounded-[1.5rem] p-6 transition-[transform,border-color] duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[168px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${guide.accentClass}`}
            >
              <div className="specular-top-light" aria-hidden="true" />
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] mb-2 opacity-95">
                  {guide.badge}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors mb-2 leading-snug">
                  {guide.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFootnoteText(guide.summary, { withoutLink: true })}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-primary transition-colors">
                <span>Read Clinical Guide</span>
                <Icon
                  name="ArrowRightIcon"
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}

          {excludeLensCards && (
            <Link
              href="/cataract-surgery-cost-medicare"
              className="group luxury-glass-card rounded-[1.5rem] p-6 border-primary/35 hover:border-primary/70 text-primary transition-[transform,border-color] duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[168px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <div className="specular-top-light" aria-hidden="true" />
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] mb-2 opacity-95">
                  Transparent Pricing
                </span>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors mb-2 leading-snug">
                  Cost &amp; Medicare Coverage Guide
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Written breakdown of Medicare Part B coverage, $0 included LENSAR ALLY® laser
                  &amp; Toric upgrades, and 0% APR financing (~$170/mo per eye).
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-white group-hover:text-primary transition-colors">
                <span>Estimate Your Coverage</span>
                <Icon
                  name="ArrowRightIcon"
                  size={13}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </Link>
          )}
        </div>

        <div className="mt-7 rounded-2xl bg-white/[0.025] border border-white/[0.08] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-slate-200 font-medium">
            Dedicated local cataract surgery offices:
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/livingston-cataract-surgery"
              className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="MapPinIcon" size={14} className="shrink-0" />
              <span>Livingston, NJ</span>
            </Link>
            <Link
              href="/denville-cataract-surgery"
              className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="MapPinIcon" size={14} className="shrink-0" />
              <span>Denville, NJ</span>
            </Link>
            <Link
              href="/newark-cataract-surgery"
              className="inline-flex items-center gap-1.5 font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="MapPinIcon" size={14} className="shrink-0" />
              <span>Newark, NJ</span>
            </Link>
            {!excludeLensCards && currentSlug !== 'cost-medicare' && (
              <Link
                href="/cataract-surgery-cost-medicare"
                className="inline-flex items-center gap-1.5 font-bold text-emerald-300 hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="DocumentCheckIcon" size={14} className="shrink-0" />
                <span>Cost &amp; Medicare Guide</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
