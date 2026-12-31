'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { SHARED_OFFICE_HOURS, type LocalOfficeData } from '@/lib/local-offices';

interface LocalOfficeMapCardProps {
  office: LocalOfficeData;
}

export default function LocalOfficeMapCard({ office }: LocalOfficeMapCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(office.fullAddress);
      setCopied(true);
      trackEvent({
        action: 'address_copy',
        category: 'Engagement',
        label: office.officeLabel,
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = office.fullAddress;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Ignore
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleDirectionsClick = () => {
    trackEvent({
      action: 'directions_click',
      category: 'Conversion',
      label: office.officeLabel,
      customParams: {
        office_city: office.city,
        destination: office.fullAddress,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      {/* Left: Interactive Embedded Google Map */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="atelier-vitrine-featured">
          <div className="atelier-vitrine-core relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#0c1018]">
            <iframe
              title={`Google Map showing Marano Eye Care ${office.city} Office at ${office.fullAddress}`}
              src={office.embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 brightness-[0.94] contrast-[1.04] saturate-[0.92]"
              allowFullScreen
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#080b13]/45 to-transparent" />
          </div>
        </div>

        {/* Access Highlights Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {office.accessHighlights.map((item) => (
            <div
              key={item.label}
              className="luxury-glass-card rounded-2xl p-4 flex items-start gap-3 overflow-hidden"
            >
              <div className="specular-top-light" aria-hidden="true" />
              <div className="w-8 h-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 text-primary">
                <Icon name={item.icon} size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-white leading-snug">{item.label}</p>
                <p className="text-xs sm:text-[13px] text-slate-200 leading-relaxed mt-0.5">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right: NAP, Actions, Hours & Nearby Towns */}
      <div className="lg:col-span-5 luxury-glass-card rounded-3xl p-5 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden border-primary/30">
        <div className="specular-top-light" aria-hidden="true" />
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2.5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Marano Eye Care · {office.county}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white mt-1 leading-tight">
                {office.officeLabel}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-full shrink-0">
              <Icon name="CheckBadgeIcon" size={13} className="text-emerald-400" />
              Accepting Patients
            </span>
          </div>

          <address className="not-italic space-y-2 text-sm text-slate-200">
            <p className="flex items-start gap-2.5 leading-snug">
              <Icon name="MapPinIcon" size={18} className="text-primary shrink-0 mt-0.5" />
              <span>
                <strong className="text-white block">{office.streetAddress}</strong>
                {office.city}, NJ {office.postalCode}
              </span>
            </p>
            <p className="flex items-center gap-2.5">
              <Icon name="PhoneIcon" size={16} className="text-primary shrink-0" />
              <a
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) =>
                  trackPhoneClick(
                    `Map Card Call: ${office.city}`,
                    extractDialedPhone(e.currentTarget, office.phoneDisplay)
                  )
                }
                className="font-bold text-white hover:text-primary transition-colors min-h-[44px] inline-flex items-center touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span suppressHydrationWarning>{office.phoneDisplay}</span>
              </a>
            </p>
          </address>

          {/* Primary Map Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={office.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDirectionsClick}
              className="btn-premium-primary inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-black font-extrabold text-sm min-h-[48px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="MapPinIcon" size={16} className="text-black shrink-0" />
              <span>Get Directions</span>
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              aria-live="polite"
              className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-white font-bold text-sm min-h-[48px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon
                name={copied ? 'CheckCircleIcon' : 'ClipboardDocumentCheckIcon'}
                size={16}
                className={copied ? 'text-emerald-400 shrink-0' : 'text-primary shrink-0'}
              />
              <span>{copied ? 'Copied!' : 'Copy Address'}</span>
            </button>
          </div>

          <p className="text-sm text-slate-200 leading-relaxed">{office.convenientLocationCopy}</p>

          {/* Office Hours Table */}
          <div className="rounded-2xl bg-black/35 border border-white/[0.08] p-3.5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-2">
              {office.city} Office Hours
            </p>
            <dl className="space-y-1.5 text-sm">
              {SHARED_OFFICE_HOURS.map((row) => (
                <div key={row.days} className="flex items-center justify-between gap-2">
                  <dt className="text-slate-200">{row.days}</dt>
                  <dd
                    className={`font-semibold tabular-nums ${
                      row.hours === 'Closed' ? 'text-slate-300' : 'text-white'
                    }`}
                  >
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-slate-200 mt-2.5 pt-2 border-t border-white/[0.08] leading-snug">
              Consultations, 3D corneal scans, and post-op visits happen here in {office.city}.
              Closed Sat/Sun.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-white/[0.08]">
          {/* Nearby Towns */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-300 mb-2">
              Nearby Communities We Serve
            </p>
            <div className="flex flex-wrap gap-1.5">
              {office.nearbyTowns.map((town) => (
                <span
                  key={town}
                  className="text-xs font-medium text-slate-200 bg-white/[0.05] border border-white/10 px-2.5 py-1 rounded-full"
                >
                  {town}
                </span>
              ))}
            </div>
          </div>

          {/* Sibling Office Switcher */}
          <Link
            href={office.siblingOffice.href}
            className="flex items-center justify-between gap-3 rounded-2xl bg-primary/[0.06] hover:bg-primary/[0.12] border border-primary/25 hover:border-primary/50 p-3.5 transition-colors min-h-[52px] touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-primary">
                Closer to {office.siblingOffice.city} ({office.siblingOffice.county})?
              </p>
              <p className="text-xs sm:text-[13px] text-slate-200 leading-snug mt-0.5">
                {office.siblingOffice.description}
              </p>
            </div>
            <Icon
              name="ArrowRightIcon"
              size={16}
              className="text-primary shrink-0 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
