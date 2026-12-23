import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import RelatedClinicalGuides from '@/components/seo/RelatedClinicalGuides';
import LocalOfficeHeroActions from '@/components/LocalOfficeHeroActions';
import LocalOfficeMapCard from '@/components/LocalOfficeMapCard';
import BookingSection from '@/app/components/BookingSection';
import StickyCTABar from '@/app/components/StickyCTABar';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { GoogleGIcon } from '@/app/components/GoogleReviewPill';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { SURGICAL_CENTER, type LocalOfficeData } from '@/lib/local-offices';

interface LocalOfficeLandingProps {
  office: LocalOfficeData;
  reviews: GoogleReviewsSummary;
}

const LENS_CARDS = [
  {
    badge: 'Non-Diffractive EDOF',
    title: 'Clareon® Vivity®',
    href: '/clareon-vivity',
    summary:
      'Ring-free X-WAVE™ optics for distance, dashboards, and laptops with minimal glare risk for night driving.',
    accent: 'border-primary/35 hover:border-primary/70 text-primary',
    cta: 'Explore Vivity®',
  },
  {
    badge: 'Full-Range Trifocal',
    title: 'Clareon® PanOptix® Pro',
    href: '/panoptix-pro',
    summary:
      '94% light utilization (ENLIGHTEN® NXT) engineered for the broadest glasses-free reading, screen, and distance range.',
    accent: 'border-purple-400/35 hover:border-purple-400/70 text-purple-300',
    cta: 'Explore PanOptix® Pro',
  },
  {
    badge: 'Pure Refractive EDOF',
    title: 'TECNIS PureSee™',
    href: '/tecnis-puresee',
    summary:
      'Purely refractive extended depth of focus with uncompromised contrast sensitivity and no FDA contrast loss warning.',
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
          {/* 1. Compact Above-the-Fold Hero (Optimized for 390×844 Mobile) */}
          <section className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 border-b border-white/[0.06] bg-gradient-to-b from-[#0b101b] via-[#070a12] to-[#05070d]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-40"
              aria-hidden="true"
              style={{
                background:
                  'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(197,160,89,0.28), transparent 72%)',
              }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-300">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <Link href="/" className="hover:text-primary transition-colors">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="text-slate-500">
                    /
                  </li>
                  <li className="text-primary font-semibold">{office.city}, NJ</li>
                </ol>
              </nav>

              <div className="max-w-3xl space-y-4">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                  {office.eyebrow}
                </p>

                <h1 className="font-display text-3xl xs:text-4xl sm:text-5xl font-medium text-white leading-[1.12] tracking-tight">
                  {office.h1}
                </h1>

                <p className="text-[15px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                  {office.heroSummary}
                </p>

                {/* 3 Concise Reassurance Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Medicare Covers Core Surgery', '10-Min Numbing Drops', '$0 Toric Upgrade'].map(
                    (chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-primary/25 px-3 py-1.5 text-xs font-semibold text-slate-100"
                      >
                        <Icon name="CheckCircleIcon" size={14} className="text-primary shrink-0" />
                        {chip}
                      </span>
                    )
                  )}
                </div>

                <div className="pt-2">
                  <LocalOfficeHeroActions
                    city={office.city}
                    officeLabel={office.officeLabel}
                    phoneDisplay={office.phoneDisplay}
                    phoneHref={office.phoneHref}
                    directionsUrl={office.directionsUrl}
                    fullAddress={office.fullAddress}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 2. Embedded Google Map & Convenient Location Card */}
          <section
            id="location"
            aria-labelledby="location-heading"
            className="py-12 sm:py-16 bg-[#06080f] border-b border-white/[0.06] scroll-mt-24"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="mb-6 sm:mb-8 max-w-2xl">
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
          </section>

          {/* 3. What Happens Here vs. Surgery Day (3-Step Visual Strip) */}
          <section
            aria-labelledby="care-journey-heading"
            className="py-12 sm:py-16 bg-[#080c15] border-b border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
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
                <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex flex-col gap-3">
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
                </div>

                <div className="rounded-3xl bg-gradient-to-b from-primary/[0.08] to-white/[0.02] border border-primary/35 p-6 flex flex-col gap-3">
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
                  <a
                    href={SURGICAL_CENTER.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline min-h-[44px] py-1 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <Icon name="MapPinIcon" size={14} className="shrink-0" />
                    <span>Directions to {SURGICAL_CENTER.name} &rarr;</span>
                  </a>
                </div>

                <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 flex flex-col gap-3">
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
                </div>
              </div>
            </div>
          </section>

          {/* 4. Local Surgeons & Verified Patient Proof */}
          <section
            aria-labelledby="surgeons-proof-heading"
            className="py-12 sm:py-16 bg-[#06080f] border-b border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-8">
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
                <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex items-start gap-4">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-primary/35 shrink-0">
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
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                      15× consecutive NJ Monthly Top Doctor and Castle Connolly Top Doctor with
                      40,000+ NJ eye surgeries performed.
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex items-start gap-4">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-primary/35 shrink-0">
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
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                      UIC Eye &amp; Ear cornea and refractive fellowship trained; Alpha Omega Alpha
                      Honor Medical Society.
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Local Patient Quotes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {office.testimonials.map((t) => (
                  <blockquote
                    key={t.name}
                    className="rounded-3xl bg-gradient-to-b from-white/[0.04] to-white/[0.015] border border-white/10 p-6 flex flex-col justify-between gap-4"
                  >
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
                        <span className="text-[11px] font-bold text-slate-200 bg-white/[0.06] border border-white/10 px-2.5 py-0.5 rounded-full">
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

          {/* 5. Compact 3-Lens Overview + Comparison & Cost Links */}
          <section
            aria-labelledby="lenses-heading"
            className="py-12 sm:py-16 bg-[#080c15] border-b border-white/[0.06]"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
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
                    href="/#vision"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline min-h-[44px] py-2 touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Compare All Lenses</span>
                    <Icon name="ArrowRightIcon" size={14} />
                  </Link>
                  <Link
                    href="/#financing"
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
                    className={`group rounded-3xl bg-white/[0.03] border p-6 flex flex-col justify-between gap-4 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${lens.accent}`}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-95">
                        {lens.badge}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-white mt-1.5 mb-2 group-hover:text-primary transition-colors">
                        {lens.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{lens.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-primary transition-colors">
                      <span>{lens.cta}</span>
                      <Icon
                        name="ArrowRightIcon"
                        size={13}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Focused Local FAQ */}
          <section
            id="faq"
            aria-labelledby="local-faq-heading"
            className="py-12 sm:py-16 bg-[#06080f] border-b border-white/[0.06] scroll-mt-24"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="mb-7 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2">
                  Common Questions
                </p>
                <h2
                  id="local-faq-heading"
                  className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight"
                >
                  {office.city} Cataract Surgery FAQ
                </h2>
              </div>

              <div className="space-y-3">
                {office.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx === 0}
                    className="group rounded-2xl bg-white/[0.03] border border-white/10 open:border-primary/40 overflow-hidden"
                  >
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 text-sm sm:text-base font-semibold text-white min-h-[56px] hover:bg-white/[0.03] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none">
                      <span>{faq.question}</span>
                      <Icon
                        name="ChevronDownIcon"
                        size={18}
                        className="text-primary shrink-0 transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <div className="px-5 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/[0.06] pt-3">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Embedded BookingSection (pre-selects office WITHOUT mutating ?loc= URL param) */}
          <BookingSection
            sectionId="booking"
            defaultOffice={office.city}
            lockUrlLocationParam
            bookingHeadline={office.bookingHeadline}
            bookingUrgencyTitle={office.bookingUrgencyTitle}
            bookingUrgencyText={office.bookingUrgencyText}
          />

          {/* Cross-links to Clinical Guides & Other Local Office */}
          <RelatedClinicalGuides />
        </main>

        <StickyCTABar initialReviews={reviews} />
        <Footer />
      </div>
    </>
  );
}
