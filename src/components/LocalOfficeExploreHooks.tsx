import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import type { LocalOfficeData } from '@/lib/local-offices';

interface LocalOfficeExploreHooksProps {
  office: LocalOfficeData;
  reviews: GoogleReviewsSummary;
}

export default function LocalOfficeExploreHooks({ office, reviews }: LocalOfficeExploreHooksProps) {
  return (
    <section
      id="explore-resources"
      aria-labelledby="explore-resources-heading"
      className="py-14 sm:py-20 bg-section-education relative overflow-x-clip scroll-mt-24 sm:scroll-mt-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 texture-fresnel-rings opacity-25 pointer-events-none"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
              Prepare Before Your {office.city} Exam
            </p>
            <h2
              id="explore-resources-heading"
              className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
            >
              Interactive Tools, 3D Models &amp; Cost Planners
            </h2>
          </div>
          <p className="text-sm text-slate-200 max-w-md leading-relaxed">
            Explore how each lens handles night headlights, compare Medicare coverage, and walk
            through the 10-minute laser procedure before you meet our surgeons.
          </p>
        </div>

        {/* Asymmetric Bento Grid: Featured Visual Hook (7 cols) + Two Stacked Visual Hooks (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Featured Hook: Interactive Vision Simulator + 60-Second Lens Match Quiz */}
          <div className="lg:col-span-7 atelier-vitrine-featured">
            <div className="atelier-vitrine-core relative h-full min-h-[340px] sm:min-h-[380px] overflow-hidden flex flex-col justify-end p-6 sm:p-8">
              <AppImage
                src="/assets/images/vivity_night_pro.jpg"
                alt="Night driving windshield preview showing minimal headlight glare with a Clareon Vivity lens"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/72 to-[#05070d]/25"
              />
              <div className="specular-top-light" aria-hidden="true" />

              <div className="relative z-10 space-y-4 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 border border-primary/45 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#FFF3D6]">
                  <Icon name="EyeIcon" size={14} className="text-primary shrink-0" />
                  <span>Interactive Vision Preview</span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    See How Each Lens Looks on Dark NJ Highways
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed mt-2">
                    Toggle between Monofocal, Vivity®, PanOptix® Pro, and PureSee™ to preview night
                    headlight clarity, dashboards, laptops, and fine print—then narrow your match in
                    60 seconds.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/#vision"
                    className="btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-black font-extrabold text-sm min-h-[46px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Launch Vision Simulator</span>
                    <Icon name="ArrowRightIcon" size={15} className="text-black shrink-0" />
                  </Link>
                  <Link
                    href="/#lens-quiz"
                    className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-white font-bold text-sm min-h-[46px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <Icon name="SparklesIcon" size={15} className="text-primary shrink-0" />
                    <span>60-Sec Lens Match Quiz</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Stacked Visual Hooks */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-5">
            {/* Hook: 5-Stage 3D Cataract Eye Time-Lapse */}
            <Link
              href="/cataract-education"
              className="group atelier-vitrine block focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-[1.75rem]"
            >
              <div className="atelier-vitrine-core relative h-full min-h-[176px] p-5 sm:p-6 flex items-center gap-4 overflow-hidden transition-colors hover:border-emerald-400/50 touch-manipulation">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-emerald-400/35 bg-[#080c14] shrink-0">
                  <AppImage
                    src="/assets/images/monofocal_iol_dark.jpg"
                    alt="Clear medical-grade acrylic intraocular lens anatomy"
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-emerald-300">
                    <Icon name="AcademicCapIcon" size={13} className="shrink-0" />
                    <span>3D Eye Time-Lapse</span>
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors leading-snug">
                    5 Stages of Cataracts &amp; Permanent Clarity
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Rotate the 3D eye model and see why acrylic replacement never clouds again.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 pt-0.5">
                    <span>Open 3D Explorer</span>
                    <Icon
                      name="ArrowRightIcon"
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Link>

            {/* Hook: LENSAR ALLY 3D Robotic Laser */}
            <Link
              href="/#lensar-ally"
              className="group atelier-vitrine block focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-[1.75rem]"
            >
              <div className="atelier-vitrine-core relative h-full min-h-[176px] p-5 sm:p-6 flex items-center gap-4 overflow-hidden transition-colors hover:border-primary/55 touch-manipulation">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-primary/35 bg-gradient-to-b from-[#161e2e] to-[#080b13] p-2 shrink-0">
                  <AppImage
                    src="/assets/images/lensar_ally_system.png"
                    alt="LENSAR ALLY 3D Robotic Femtosecond Laser System"
                    fill
                    sizes="112px"
                    className="object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    <Icon name="CpuChipIcon" size={13} className="shrink-0" />
                    <span>$0 Extra Laser Fee</span>
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors leading-snug">
                    LENSAR ALLY® 3D Robotic Laser
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    Blade-free iris registration always included in every premium lens package.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary pt-0.5">
                    <span>See How It Works</span>
                    <Icon
                      name="ArrowRightIcon"
                      size={13}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom 3-Column Utility Hooks: Cost Estimator, Recovery Timeline, Patient Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            href="/cataract-surgery-cost-medicare"
            className="group luxury-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-emerald-400/25 hover:border-emerald-400/60 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <div className="specular-top-light" aria-hidden="true" />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center text-emerald-300">
                <Icon name="BanknotesIcon" size={19} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors">
                Medicare &amp; Cost Estimator
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                See what Medicare Part B covers, $0 custom Toric upgrades, and ~$171/mo per eye 0%
                APR financing options.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
              <span>Estimate Your Coverage</span>
              <Icon
                name="ArrowRightIcon"
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>

          <Link
            href="/#recovery"
            className="group luxury-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-primary/25 hover:border-primary/60 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <div className="specular-top-light" aria-hidden="true" />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
                <Icon name="ClockIcon" size={19} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors">
                Day-by-Day Recovery Timeline
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                10-minute numbing-drop procedure. Most patients return to screens and driving within
                24–48 hours.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-primary">
              <span>View Healing Timeline</span>
              <Icon
                name="ArrowRightIcon"
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>

          <Link
            href="/#testimonials"
            className="group luxury-glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4 border border-sky-400/25 hover:border-sky-400/60 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <div className="specular-top-light" aria-hidden="true" />
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300">
                <Icon name="StarIcon" size={19} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-primary transition-colors">
                {reviews.ratingFormatted}★ Patient Stories ({reviews.displayCount})
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Filter verified NJ cataract surgery outcomes by lens implant, night driving, golf,
                and reading freedom.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300">
              <span>Browse All Patient Stories</span>
              <Icon
                name="ArrowRightIcon"
                size={13}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
