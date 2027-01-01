import React from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import LocalOfficeHeroActions from '@/components/LocalOfficeHeroActions';
import LocalOfficeHeroShowcase from '@/components/LocalOfficeHeroShowcase';
import LocalOfficeMapCard from '@/components/LocalOfficeMapCard';
import LocalOfficeExploreHooks from '@/components/LocalOfficeExploreHooks';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import StickyCTABar from '@/app/components/StickyCTABar';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { GoogleGIcon } from '@/app/components/GoogleReviewPill';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { SURGICAL_CENTER, type LocalOfficeData } from '@/lib/local-offices';

const BookingSection = dynamic(() => import('@/app/components/BookingSection'));

interface LocalOfficeLandingProps {
  office: LocalOfficeData;
  reviews: GoogleReviewsSummary;
}

const LENS_CARDS = [
  {
    badge: 'Non-Diffractive EDOF',
    title: 'Clareon® Vivity®',
    href: '/clareon-vivity',
    src: '/assets/images/vivity_iol_real.jpg',
    alt: 'Clareon Vivity non-diffractive extended depth of focus intraocular lens',
    specTag: 'Monofocal-Like Night Clarity',
    summary:
      'Ring-free X-WAVE™ optics for distance, dashboards, and laptops with minimal glare risk for night driving.',
    accent: 'border-primary/35 hover:border-primary/70 text-primary',
    cta: 'Explore Vivity®',
  },
  {
    badge: 'Full-Range Trifocal',
    title: 'Clareon® PanOptix® Pro',
    href: '/panoptix-pro',
    src: '/assets/images/panoptix_iol_real.jpg',
    alt: 'Clareon PanOptix Pro trifocal intraocular lens',
    specTag: '94% Light Utilization',
    summary:
      'ENLIGHTEN® NXT optics engineered for the broadest glasses-free reading, screen, and distance range.',
    accent: 'border-purple-400/35 hover:border-purple-400/70 text-purple-300',
    cta: 'Explore PanOptix® Pro',
  },
  {
    badge: 'Pure Refractive EDOF',
    title: 'TECNIS PureSee™',
    href: '/tecnis-puresee',
    src: '/assets/images/puresee_iol_real.jpg',
    alt: 'TECNIS PureSee pure refractive EDOF intraocular lens',
    specTag: 'No FDA Contrast Loss Warning',
    summary:
      'Purely refractive extended depth of focus with uncompromised contrast sensitivity for dark highways and screens.',
    accent: 'border-sky-400/35 hover:border-sky-400/70 text-sky-300',
    cta: 'Explore PureSee™',
  },
] as const;

function buildLocalSchemas(office: LocalOfficeData, reviews: GoogleReviewsSummary) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://premium-iol.maranoeye.com';
  const pageUrl = `${baseUrl}/${office.slug}`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': `${pageUrl}#clinic`,
      name: `Marano Eye Care - ${office.officeLabel}`,
      url: pageUrl,
      image: `${baseUrl}/assets/images/marano_logo.png`,
      telephone: `+1-${office.phoneDisplay.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3')}`,
      priceRange: '$$$',
      hasMap: office.mapsUrl,
      address: {
        '@type': 'PostalAddress',
        streetAddress: office.streetAddress,
        addressLocality: office.city,
        addressRegion: 'NJ',
        postalCode: office.postalCode,
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: office.latitude,
        longitude: office.longitude,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '09:00',
          closes: '17:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Friday',
          opens: '08:00',
          closes: '16:00',
        },
      ],
      areaServed: [
        `${office.city}, NJ`,
        `${office.county}, NJ`,
        ...office.nearbyTowns.map((t) => `${t}, NJ`),
      ].map((name) => ({ '@type': 'Place', name })),
      medicalSpecialty: ['Ophthalmology', 'Surgical'],
      isAcceptingNewPatients: true,
      parentOrganization: {
        '@id': `${baseUrl}/#medical-business`,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: reviews.ratingFormatted,
        bestRating: '5',
        worstRating: '1',
        reviewCount: String(reviews.reviewCount),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: baseUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: `${office.city} Cataract Surgery`,
          item: pageUrl,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: office.metaTitle,
      description: office.metaDescription,
      isPartOf: { '@id': `${baseUrl}/#website` },
      publisher: { '@id': `${baseUrl}/#medical-business` },
      dateModified: '2027-01-01',
      lastReviewed: '2027-01-01',
      author: [{ '@id': `${baseUrl}/#dr-marano` }, { '@id': `${baseUrl}/#dr-raouf` }],
      reviewedBy: [{ '@id': `${baseUrl}/#dr-marano` }, { '@id': `${baseUrl}/#dr-raouf` }],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '#faq h2', '#faq summary'],
      },
      about: { '@id': `${pageUrl}#clinic` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: office.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];
}

export default function LocalOfficeLanding({ office, reviews }: LocalOfficeLandingProps) {
  const schemas = buildLocalSchemas(office, reviews);

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={`${office.slug}-schema-${idx}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-[100dvh] bg-background text-foreground" suppressHydrationWarning>
        <Header />

        <main id="main-content" className="overflow-x-clip">
          {/* 1. Asymmetric Luxury Clinical Atelier Hero */}
          <section className="relative overflow-hidden pt-[calc(4.6rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-12 sm:pb-20 border-b border-white/[0.08] hero-atelier-backdrop">
            <div
              className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/45 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -top-20 right-[-8%] w-[520px] h-[520px] rounded-full opacity-55"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,105,0.2) 0%, rgba(197,160,89,0.06) 42%, transparent 72%)',
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              {/* Top Breadcrumb Row */}
              <div className="flex flex-wrap items-center gap-2 pb-2.5 mb-3 sm:pb-3.5 sm:mb-6 border-b border-white/[0.06]">
                <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-muted-foreground">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:text-primary transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
                        <span>Home</span>
                      </Link>
                    </li>
                    <li className="inline-flex items-center gap-2">
                      <span aria-hidden="true" className="text-white/25">
                        /
                      </span>
                      <span className="text-primary font-semibold">{office.city}, NJ</span>
                    </li>
                  </ol>
                </nav>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 xl:gap-12 items-center">
                {/* Left: Editorial Display Headline, Proof Strip & Primary Actions */}
                <div className="lg:col-span-7 space-y-3 sm:space-y-5 min-w-0">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#111623] border border-primary/40 px-3 py-1 sm:px-3.5 sm:py-1.5 text-xs font-bold uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#FFF3D6] shadow-[inset_0_1px_0_rgba(255,240,200,0.18)] max-w-full">
                    <span
                      className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(197,160,89,0.9)] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{office.eyebrow}</span>
                  </div>

                  <h1 className="font-display text-[clamp(1.8rem,1.25rem+3vw,3.75rem)] font-medium leading-[1.08] tracking-display-tight text-white">
                    <span className="block text-white">{office.heroTitleLine1}</span>
                    <span className="block hero-display-gold font-semibold mt-1 pb-0.5">
                      {office.heroTitleLine2}
                    </span>
                  </h1>

                  <p className="text-[15px] sm:text-lg text-slate-100 leading-[1.5] sm:leading-[1.65] max-w-2xl">
                    {office.heroSummary}
                  </p>

                  {/* 3-Column Proof Metric Strip (Crisp 2-Line Cards, Balanced on Mobile & Desktop) */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-2xl pt-0.5">
                    <div className="luxury-glass-card rounded-2xl px-2.5 sm:px-4 py-2 sm:py-3.5 border border-emerald-400/30">
                      <div className="specular-top-light" aria-hidden="true" />
                      <p className="font-display text-[14.5px] sm:text-2xl font-semibold text-emerald-300 leading-tight">
                        Medicare
                      </p>
                      <p className="text-[12px] sm:text-xs font-medium text-slate-100 leading-snug mt-0.5">
                        Core Care Covered
                      </p>
                    </div>
                    <div className="luxury-glass-card rounded-2xl px-2.5 sm:px-4 py-2 sm:py-3.5 border border-primary/25">
                      <div className="specular-top-light" aria-hidden="true" />
                      <p className="font-display text-[14.5px] sm:text-2xl font-semibold text-[#FFF3D6] leading-tight tabular-nums inline-flex items-center gap-1">
                        <span>{reviews.ratingFormatted}</span>
                        <Icon
                          name="StarIcon"
                          variant="solid"
                          size={14}
                          className="text-primary shrink-0 sm:w-[18px] sm:h-[18px]"
                        />
                      </p>
                      <p className="text-[12px] sm:text-xs font-medium text-slate-100 leading-snug mt-0.5">
                        {reviews.displayCount} Reviews
                      </p>
                    </div>
                    <div className="luxury-glass-card rounded-2xl px-2.5 sm:px-4 py-2 sm:py-3.5 border border-primary/25">
                      <div className="specular-top-light" aria-hidden="true" />
                      <p className="font-display text-[14.5px] sm:text-2xl font-semibold text-[#FFF3D6] leading-tight">
                        Upfront
                      </p>
                      <p className="text-[12px] sm:text-xs font-medium text-slate-100 leading-snug mt-0.5">
                        Written Quote
                      </p>
                    </div>
                  </div>

                  <div className="hidden sm:block pt-1">
                    <LocalOfficeHeroActions
                      city={office.city}
                      officeLabel={office.officeLabel}
                      phoneDisplay={office.phoneDisplay}
                      phoneHref={office.phoneHref}
                      directionsUrl={office.directionsUrl}
                      fullAddress={office.fullAddress}
                    />
                  </div>

                  <div className="hidden sm:block pt-1">
                    <MedicalReviewBadge compact />
                  </div>
                </div>

                {/* Right: Above-the-Fold 3-Field Consultation Form (Pre-locked to This Office) */}
                <div id="local-hero-form" className="lg:col-span-5 min-w-0 scroll-mt-24">
                  <div className="relative hero-doppel-frame">
                    <div
                      id="booking"
                      className="relative hero-doppel-core p-4 sm:p-6 scroll-mt-24 overflow-hidden"
                    >
                      <div
                        className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/80 to-transparent pointer-events-none z-10"
                        aria-hidden="true"
                      />
                      <HeroConsultationForm
                        embedded
                        hideStatusBadge
                        defaultCity={office.city}
                        heading={`Book Your ${office.city} 1-on-1 MD Consult`}
                        subheading="Unhurried exam with Dr. Marano or Dr. Raouf · Written cost summary upfront"
                        submitLabel={`Book My ${office.city} Consult`}
                        sourceTag={`${office.city} Hero Form`}
                        idPrefix={`local-${office.city.toLowerCase()}-hero`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Local Showcase (Surgeons, Laser & IOLs) + Full-Width Embedded Google Map & NAP Card */}
          <section
            id="location"
            aria-labelledby="location-heading"
            className="py-14 sm:py-20 bg-section-education relative overflow-x-clip scroll-mt-24 sm:scroll-mt-28"
          >
            <div className="absolute inset-0 texture-fresnel-rings opacity-35 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-14 sm:space-y-16">
              {/* Balanced 2-Column Intro + Interactive Surgeons / Laser / Lenses Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-5 space-y-3 max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                    {office.city} Care Overview
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight">
                    Two Top Surgeons. Bladeless 3D Laser. Three Premium Lenses.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    Preview the doctors, robotic technology, and FDA-approved lens implants
                    available through our {office.city} office before your 1-on-1 evaluation.
                  </p>
                </div>
                <div className="lg:col-span-7 min-w-0">
                  <LocalOfficeHeroShowcase office={office} reviews={reviews} />
                </div>
              </div>

              {/* Full-Width 12-Column Map, Access Highlights, Hours & NAP Card */}
              <div id="location-map" className="space-y-6 scroll-mt-24 sm:scroll-mt-28">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
                    Directions, Hours &amp; Parking
                  </p>
                  <h2
                    id="location-heading"
                    className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                  >
                    {office.convenientLocationHeadline}
                  </h2>
                </div>
                <LocalOfficeMapCard office={office} />
              </div>
            </div>
          </section>

          <hr className="section-divider" aria-hidden="true" />

          {/* 3. What Happens Here vs. Surgery Day (3-Step Visual Strip) */}
          <section
            aria-labelledby="care-journey-heading"
            className="py-14 sm:py-20 bg-section-recovery relative overflow-x-clip"
          >
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="mb-7 sm:mb-9 max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
                  Clear Expectations
                </p>
                <h2
                  id="care-journey-heading"
                  className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                >
                  What Happens in {office.city} vs. Surgery Day
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="atelier-vitrine">
                  <div className="atelier-vitrine-core h-full p-6 flex flex-col gap-3 overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Step 1 · {office.city} Office
                      </span>
                      <span className="w-8 h-8 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-xs font-extrabold text-primary">
                        1
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      1-on-1 Exam &amp; 3D Scan
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Matthew Marano Jr., MD or Sherief Raouf, MD personally evaluates your cornea,
                      cataract, and lifestyle right here at {office.streetAddress}—never delegated.
                    </p>
                    <Link
                      href="/#lens-quiz"
                      className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon name="SparklesIcon" size={14} className="shrink-0" />
                      <span>Take the 60-Second Lens Quiz &rarr;</span>
                    </Link>
                  </div>
                </div>

                <div className="atelier-vitrine-featured">
                  <div className="atelier-vitrine-core h-full p-6 flex flex-col gap-3 overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Step 2 · {SURGICAL_CENTER.cityState}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-primary text-black flex items-center justify-center text-xs font-extrabold">
                        2
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      10-Min Laser Procedure
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      Performed at accredited{' '}
                      <strong className="text-white">{SURGICAL_CENTER.name}</strong> in Cedar Knolls
                      with numbing drops only—no needles and no stitches.
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={SURGICAL_CENTER.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        <Icon name="MapPinIcon" size={14} className="shrink-0" />
                        <span>Directions &rarr;</span>
                      </a>
                      <Link
                        href="/#lensar-ally"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-primary transition-colors min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        <Icon name="CpuChipIcon" size={14} className="text-primary shrink-0" />
                        <span>Explore 3D Laser &rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="atelier-vitrine">
                  <div className="atelier-vitrine-core h-full p-6 flex flex-col gap-3 overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
                        Step 3 · {office.city} Office
                      </span>
                      <span className="w-8 h-8 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-xs font-extrabold text-primary">
                        3
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      Post-Op Follow-Ups
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Your healing checks return right back to our convenient {office.city} office,
                      with a full 90 days of post-operative surgeon care included.
                    </p>
                    <Link
                      href="/#recovery"
                      className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon name="ClockIcon" size={14} className="shrink-0" />
                      <span>View Day-by-Day Recovery &rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <hr className="section-divider" aria-hidden="true" />

          {/* 4. Local Surgeons & Verified Patient Proof */}
          <section
            aria-labelledby="surgeons-proof-heading"
            className="py-14 sm:py-20 bg-section-trust relative overflow-x-clip"
          >
            <div className="absolute inset-0 texture-atelier-pinstripe opacity-60 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
                    Your {office.county} Cataract Surgeons
                  </p>
                  <h2
                    id="surgeons-proof-heading"
                    className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                  >
                    Experienced Surgeons. Zero Delegation.
                  </h2>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-primary/25 px-4 py-2 text-xs font-semibold text-slate-100 w-fit tabular-nums">
                  <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
                  <strong className="text-white">{reviews.ratingFormatted}</strong>
                  <Icon name="StarIcon" variant="solid" size={12} className="text-primary" />
                  <span>{reviews.displayCount} Google Reviews · 40,000+ NJ Surgeries</span>
                </div>
              </div>

              {/* Surgeons Strip */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="luxury-glass-card rounded-3xl p-5 sm:p-6 flex items-start gap-4 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-primary/40 shadow-[0_8px_24px_rgba(0,0,0,0.5)] shrink-0">
                    <AppImage
                      src="/assets/images/Marano-1777328574709.jpg"
                      alt="Matthew Marano Jr., MD"
                      fill
                      className="object-cover object-top"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      Matthew Marano Jr., MD
                    </h3>
                    <p className="text-xs font-semibold text-primary mt-0.5">
                      Founder &amp; Chief of Ophthalmology
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-2">
                      15× consecutive NJ Monthly Top Doctor and Castle Connolly Top Doctor with
                      40,000+ NJ eye surgeries performed.
                    </p>
                    <Link
                      href="/#trust"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 mt-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <span>Full Bio &amp; Hospital Affiliations</span>
                      <Icon name="ArrowRightIcon" size={13} />
                    </Link>
                  </div>
                </div>

                <div className="luxury-glass-card rounded-3xl p-5 sm:p-6 flex items-start gap-4 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-primary/40 shadow-[0_8px_24px_rgba(0,0,0,0.5)] shrink-0">
                    <AppImage
                      src="/assets/images/Raouf.jpg"
                      alt="Sherief Raouf, MD"
                      fill
                      className="object-cover object-top"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
                      Sherief Raouf, MD
                    </h3>
                    <p className="text-xs font-semibold text-primary mt-0.5">
                      Board-Certified Ophthalmologist &amp; Cornea Subspecialist
                    </p>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-2">
                      UIC Eye &amp; Ear cornea and refractive fellowship trained; Alpha Omega Alpha
                      Honor Medical Society.
                    </p>
                    <Link
                      href="/#trust"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 mt-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <span>Fellowship &amp; Credentials</span>
                      <Icon name="ArrowRightIcon" size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Verified Local Patient Quotes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {office.testimonials.map((t) => (
                  <blockquote
                    key={t.name}
                    className="luxury-glass-card rounded-3xl p-6 flex flex-col justify-between gap-4 overflow-hidden"
                  >
                    <div className="specular-top-light" aria-hidden="true" />
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                          {[0, 1, 2, 3, 4].map((i) => (
                            <Icon
                              key={i}
                              name="StarIcon"
                              variant="solid"
                              size={13}
                              className="text-primary"
                            />
                          ))}
                        </div>
                        <span className="text-xs font-bold text-slate-200 bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-full">
                          {t.lens}
                        </span>
                      </div>
                      <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="flex items-center gap-3 pt-3 border-t border-white/[0.08]">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary/35 shrink-0">
                        <AppImage
                          src={t.avatar}
                          alt={`Patient ${t.name}`}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-tight">{t.name}</p>
                        <p className="text-xs text-slate-300">
                          {t.location} · {t.surgeon}
                        </p>
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>

          <hr className="section-divider" aria-hidden="true" />

          {/* 5. Compact 3-Lens Overview + Comparison & Cost Links */}
          <section
            aria-labelledby="lenses-heading"
            className="py-14 sm:py-20 bg-section-physics relative overflow-x-clip"
          >
            <div className="absolute inset-0 texture-ray-grid opacity-30 pointer-events-none" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
                    FDA-Approved Premium IOLs
                  </p>
                  <h2
                    id="lenses-heading"
                    className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                  >
                    Compare Your Lens Options in {office.city}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-3 text-xs sm:text-sm font-bold">
                  <Link
                    href="/compare-premium-iols"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline min-h-[44px] py-2 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Compare All Lenses</span>
                    <Icon name="ArrowRightIcon" size={14} />
                  </Link>
                  <Link
                    href="/cataract-surgery-cost-medicare"
                    className="inline-flex items-center gap-1.5 text-slate-200 hover:text-primary transition-colors min-h-[44px] py-2 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Medicare &amp; Cost Guide</span>
                    <Icon name="ArrowRightIcon" size={14} />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {LENS_CARDS.map((lens) => (
                  <Link
                    key={lens.href}
                    href={lens.href}
                    className="group atelier-vitrine block focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-[1.75rem]"
                  >
                    <div
                      className={`atelier-vitrine-core h-full flex flex-col justify-between overflow-hidden transition-colors touch-manipulation ${lens.accent}`}
                    >
                      <div className="specular-top-light" aria-hidden="true" />
                      <div>
                        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#080b13]">
                          <AppImage
                            src={lens.src}
                            alt={lens.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#080b13] to-transparent"
                          />
                          <span className="absolute bottom-2.5 left-4 inline-flex items-center rounded-full bg-black/75 border border-white/15 px-2.5 py-0.5 text-xs font-semibold text-slate-100 backdrop-blur-sm">
                            {lens.specTag}
                          </span>
                        </div>
                        <div className="p-5 sm:p-6">
                          <span className="text-xs font-bold uppercase tracking-[0.14em] opacity-95">
                            {lens.badge}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-white mt-1.5 mb-2 group-hover:text-primary transition-colors">
                            {lens.title}
                          </h3>
                          <p className="text-sm text-slate-200 leading-relaxed">{lens.summary}</p>
                        </div>
                      </div>
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-primary transition-colors">
                          <span>{lens.cta}</span>
                          <Icon
                            name="ArrowRightIcon"
                            size={13}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <hr className="section-divider" aria-hidden="true" />

          {/* 5b. Interactive Tools, 3D Models & Cost Planner Hooks */}
          <LocalOfficeExploreHooks office={office} reviews={reviews} />

          <hr className="section-divider" aria-hidden="true" />

          {/* 6. Focused Local FAQ */}
          <section
            id="faq"
            aria-labelledby="local-faq-heading"
            className="py-14 sm:py-20 bg-section-faq relative overflow-x-clip scroll-mt-24 sm:scroll-mt-28"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 texture-architectural-columns opacity-40 pointer-events-none"
            />
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="mb-8 text-center">
                <div className="atelier-kicker mb-3">Common Questions</div>
                <h2
                  id="local-faq-heading"
                  className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                >
                  {office.city} Cataract Surgery FAQ
                </h2>
              </div>

              <div className="space-y-3.5">
                {office.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group luxury-glass-card rounded-2xl border border-white/10 open:border-primary/45 overflow-hidden"
                  >
                    <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-sm sm:text-base font-semibold text-white min-h-[56px] hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
                      <span>{faq.question}</span>
                      <span className="w-8 h-8 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0 transition-transform duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-black group-open:border-primary">
                        <Icon name="ChevronDownIcon" size={14} />
                      </span>
                    </summary>
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-200 leading-relaxed border-t border-white/[0.06] pt-3.5">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Embedded BookingSection (pre-selects office WITHOUT mutating ?loc= URL param) */}
          <BookingSection
            sectionId="bottom-booking"
            defaultOffice={office.city}
            lockUrlLocationParam
            bookingHeadline={office.bookingHeadline}
            bookingUrgencyTitle={office.bookingUrgencyTitle}
            bookingUrgencyText={office.bookingUrgencyText}
          />

          {/* Cross-links to Clinical Guides & Other Local Offices */}
          <RelatedClinicalGuides excludeLensCards />
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
