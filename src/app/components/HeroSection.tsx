'use client';

import { useState, useEffect } from 'react';
import HeroAuthorityDock from '@/app/components/HeroAuthorityDock';
import HeroInteractiveCard from '@/app/components/HeroInteractiveCard';
import HeroMobileDock from '@/app/components/HeroMobileDock';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';

interface HeroSectionProps {
  badgeText?: string;
  heroTitleLine1?: string;
  heroTitleLine2?: string;
  heroDesc?: string;
}

export default function HeroSection({
  badgeText,
  heroTitleLine1,
  heroTitleLine2,
  heroDesc,
}: HeroSectionProps) {
  const [office, setOffice] = useState<OfficeContext>({
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Surgical Concierge',
    heroLocationText: 'Livingston, Denville & Newark, NJ',
    isPaid: false,
  });

  useEffect(() => {
    const nextOffice = getOfficeContext();
    setOffice(nextOffice);
    if (nextOffice.phoneHref !== 'tel:9733220100' && window.CallTrk?.swap) {
      try {
        window.CallTrk.swap();
      } catch {
        // Ignore swap errors
      }
    }
  }, []);

  return (
    <section className="relative overflow-hidden pt-[4.75rem] xs:pt-20 sm:pt-24 lg:pt-28 xl:pt-32 pb-12 sm:pb-16 lg:pb-20 xl:pb-24 hero-atelier-backdrop">
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-10 xl:gap-12 items-center min-w-0">
          {/* Left Column: Editorial Headline, Mobile Conversion Dock & Surgeon Authority */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-7 flex flex-col items-start">
            {badgeText ? (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#151a28] to-[#0d101a] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)] mb-4 sm:mb-5 max-w-full">
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(197,160,89,0.95)] shrink-0" />
                <span className="min-w-0 break-words text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F6E6C4] leading-snug">
                  {badgeText}
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-4 sm:mb-5">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#151a28] to-[#0d101a] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-70" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary shadow-[0_0_10px_rgba(197,160,89,0.95)]" />
                  </span>
                  <span className="text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.15em] text-[#F6E6C4] whitespace-nowrap">
                    MARANO EYE CARE · LIVINGSTON &amp; DENVILLE, NJ
                  </span>
                </div>
              </div>
            )}

            <h1 className="font-display text-[2.2rem] xs:text-[2.45rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.95rem] 2xl:text-[4.2rem] font-medium leading-[1.05] tracking-display-tight text-white mb-4 sm:mb-5 max-w-2xl">
              <span className="block">{heroTitleLine1 || 'One Surgery. One Decision.'}</span>
              <span className="block hero-display-gold font-semibold mt-1.5 pb-1">
                {heroTitleLine2 || 'A Lifetime of Effortless Vision.'}
              </span>
            </h1>

            <p className="text-[15.5px] sm:text-lg xl:text-[1.125rem] text-slate-200 max-w-xl leading-[1.65] mb-6 font-normal">
              {heroDesc || (
                <>
                  Cataract surgery is a once-in-a-lifetime opportunity to restore—and elevate—how
                  you see the world. Using{' '}
                  <span className="text-white font-medium">LENSAR ALLY®</span> laser precision and
                  the world&apos;s most advanced intraocular lenses,{' '}
                  <span className="text-white font-medium">Matthew Marano Jr., MD</span> and{' '}
                  <span className="text-white font-medium">Sherief Raouf, MD</span> tailor your
                  vision to the way you actually live.
                </>
              )}
            </p>

            <HeroMobileDock office={office} />
            <HeroAuthorityDock office={office} />
          </div>

          {/* Right Column: Optical Jewel-Box Interactive Lens Quiz & Consultation Card */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-5">
            <HeroInteractiveCard />
          </div>
        </div>
      </div>
    </section>
  );
}
