'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import DeferredSection from '@/components/ui/DeferredSection';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';

const TestimonialsSection = dynamic(() => import('@/app/components/TestimonialsSection'), {
  ssr: false,
});
const CataractEducationTeaserSection = dynamic(
  () => import('@/app/components/CataractEducationTeaserSection'),
  { ssr: false }
);
const InteractiveMediaHubSection = dynamic(
  () => import('@/app/components/InteractiveMediaHubSection'),
  { ssr: false }
);
const LensarAllySection = dynamic(() => import('@/app/components/LensarAllySection'), {
  ssr: false,
});
const RecoveryTimelineSection = dynamic(() => import('@/app/components/RecoveryTimelineSection'), {
  ssr: false,
});
const FAQSection = dynamic(() => import('@/app/components/FAQSection'), { ssr: false });
const StickyCTABar = dynamic(() => import('@/app/components/StickyCTABar'), { ssr: false });

export function DeferredTestimonials({ reviews }: { reviews: GoogleReviewsSummary }) {
  return (
    <DeferredSection
      id="testimonials"
      minHeightClass="min-h-[760px]"
      hashTriggers={['reviews']}
      placeholder={
        <section
          id="testimonials"
          aria-label="Patient reviews and outcomes"
          className="py-16 sm:py-24 border-t border-white/[0.04] bg-section-testimonials min-h-[760px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3">
              Verified Patient Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-foreground mb-4">
              {reviews.ratingFormatted}★ Rated Across {reviews.displayCount} Google Reviews
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto mb-8">
              Real cataract surgery outcomes from patients across Livingston, Denville, Newark,
              Short Hills, and Morristown with Matthew Marano Jr., MD and Sherief Raouf, MD.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left max-w-4xl mx-auto text-sm text-muted-foreground">
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-semibold text-foreground">Livingston Office</p>
                <p>200 South Orange Ave, Suite 209</p>
                <a
                  href="tel:9733220100"
                  className="inline-flex items-center min-h-[44px] text-primary font-semibold"
                >
                  (973) 322-0100
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-semibold text-foreground">Denville Office</p>
                <p>16 Pocono Rd, Suite 301</p>
                <a
                  href="tel:9736257970"
                  className="inline-flex items-center min-h-[44px] text-primary font-semibold"
                >
                  (973) 625-7970
                </a>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="font-semibold text-foreground">Newark Office</p>
                <p>306 Martin L. King Blvd</p>
                <a
                  href="tel:9738775534"
                  className="inline-flex items-center min-h-[44px] text-primary font-semibold"
                >
                  (973) 877-5534
                </a>
              </div>
            </div>
          </div>
        </section>
      }
    >
      <TestimonialsSection initialReviews={reviews} />
    </DeferredSection>
  );
}

export function DeferredCataractEducation() {
  return (
    <DeferredSection
      id="cataract-education"
      minHeightClass="min-h-[560px]"
      placeholder={
        <section
          id="cataract-education"
          aria-label="Cataract Education and 3D Optical Simulation"
          className="py-14 sm:py-20 bg-section-education min-h-[560px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c98c] mb-3">
              Interactive 3D Eye Time-Lapse · 5 Clinical Stages
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-white max-w-2xl mb-4">
              Cataracts Cloud Your Sight Over Years. One 10-Minute Replacement Clears Them Forever.
            </h2>
            <p className="text-sm sm:text-base text-slate-200 max-w-2xl mb-6">
              Replacing your clouded natural lens with medical-grade acrylic restores vivid clarity
              and prevents a cataract from ever forming again.
            </p>
            <Link
              href="/cataract-education"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-black text-sm font-bold"
            >
              Explore Full 5-Stage Cataract Guide
            </Link>
          </div>
        </section>
      }
    >
      <CataractEducationTeaserSection />
    </DeferredSection>
  );
}

export function DeferredInteractiveMediaHub() {
  return (
    <DeferredSection
      id="vision"
      minHeightClass="min-h-[1200px]"
      hashTriggers={['lenses', 'physics', 'iol-simulator', 'vision-simulator']}
      placeholder={
        <section
          id="vision"
          aria-label="FDA-Approved Premium Intraocular Lenses"
          className="py-12 sm:py-16 lg:py-20 bg-section-physics border-t border-white/[0.05] min-h-[1200px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2.5">
              FDA-Approved Premium Lenses
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white mb-4">
              Choose How You Want to See For Life
            </h2>
            <p className="text-base text-slate-200 max-w-2xl mx-auto mb-8">
              Compare Clareon Vivity, Clareon PanOptix Pro, and TECNIS PureSee lenses side-by-side.
              Custom Toric astigmatism correction is included at $0 additional fee.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto text-sm">
              <Link
                href="/clareon-vivity"
                className="rounded-2xl border border-primary/40 bg-white/[0.03] p-5 text-left hover:border-primary"
              >
                <p className="font-display text-lg font-semibold text-white">Clareon® Vivity®</p>
                <p className="text-slate-300 mt-1">
                  Non-diffractive EDOF lens for night drivers and screen clarity.
                </p>
              </Link>
              <Link
                href="/panoptix-pro"
                className="rounded-2xl border border-purple-400/40 bg-white/[0.03] p-5 text-left hover:border-purple-400"
              >
                <p className="font-display text-lg font-semibold text-white">
                  Clareon® PanOptix® Pro
                </p>
                <p className="text-slate-300 mt-1">
                  Trifocal IOL for full distance, computer, and reading freedom.
                </p>
              </Link>
              <Link
                href="/tecnis-puresee"
                className="rounded-2xl border border-sky-400/40 bg-white/[0.03] p-5 text-left hover:border-sky-400"
              >
                <p className="font-display text-lg font-semibold text-white">TECNIS PureSee™</p>
                <p className="text-slate-300 mt-1">
                  Purely refractive EDOF lens with high low-light contrast.
                </p>
              </Link>
            </div>
          </div>
        </section>
      }
    >
      <InteractiveMediaHubSection />
    </DeferredSection>
  );
}

export function DeferredLensarAlly() {
  return (
    <DeferredSection
      id="lensar-ally"
      minHeightClass="min-h-[680px]"
      placeholder={
        <section
          id="lensar-ally"
          aria-label="LENSAR ALLY Laser Cataract Technology"
          className="py-12 sm:py-20 bg-section-lensar min-h-[680px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2.5">
              Bladeless 3D Laser Precision
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-foreground mb-3">
              LENSAR ALLY® Adaptive Cataract Treatment
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              Real-time 3D corneal mapping and iris registration for gentler cataract removal and
              exact astigmatism alignment.
            </p>
          </div>
        </section>
      }
    >
      <LensarAllySection />
    </DeferredSection>
  );
}

export function DeferredRecoveryTimeline() {
  return (
    <DeferredSection
      id="recovery"
      minHeightClass="min-h-[580px]"
      placeholder={
        <section
          id="recovery"
          aria-label="Cataract Surgery Recovery Timeline"
          className="py-16 sm:py-24 bg-section-recovery min-h-[580px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2.5">
              Fast Outpatient Recovery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-foreground mb-3">
              Your Recovery Timeline
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              10-minute procedure under numbing drops. Most patients drive and return to screens
              within 24 to 48 hours.
            </p>
          </div>
        </section>
      }
    >
      <RecoveryTimelineSection />
    </DeferredSection>
  );
}

export function DeferredFAQ() {
  return (
    <DeferredSection
      id="faq"
      minHeightClass="min-h-[760px]"
      placeholder={
        <section
          id="faq"
          aria-label="Frequently Asked Questions"
          className="py-12 sm:py-20 lg:py-24 bg-section-faq border-t border-white/[0.04] min-h-[760px] scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-3">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-foreground mb-3">
              Clear Answers Before Your Consultation
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl">
              Learn about Medicare coverage, night driving clarity, numbing drops anesthesia,
              recovery timelines, and $0 Toric astigmatism upgrades.
            </p>
          </div>
        </section>
      }
    >
      <FAQSection />
    </DeferredSection>
  );
}

export function DeferredStickyCTABar({ reviews }: { reviews: GoogleReviewsSummary }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const activate = () => setReady(true);
    if (window.scrollY > 200) {
      activate();
      return;
    }
    const onScroll = () => {
      if (window.scrollY > 200) {
        activate();
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const timer = window.setTimeout(activate, 3500);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  if (!ready) return null;
  return <StickyCTABar initialReviews={reviews} />;
}
