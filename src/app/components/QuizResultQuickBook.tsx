'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import styles from './BookingSection.module.css';
import type { LensResult } from '@/lib/lens-quiz-data';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackConsultationBooking,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import {
  getNjOfficeStatus,
  getOfficeContext,
  getTrackingParams,
  setUrlLocationParam,
  type NjOfficeStatus,
} from '@/lib/tracking-params';
import { validateConsultationBooking } from '@/lib/validation';

const OFFICES = [
  {
    label: 'Livingston',
    value: 'Livingston Office (200 South Orange Ave)',
    phone: '(973) 322-0100',
    href: 'tel:9733220100',
  },
  {
    label: 'Denville',
    value: 'Denville Office (16 Pocono Rd)',
    phone: '(973) 625-7970',
    href: 'tel:9736257970',
  },
  {
    label: 'Newark',
    value: 'Newark Office (306 Martin L. King Blvd)',
    phone: '(973) 877-5534',
    href: 'tel:9738775534',
  },
];

const LENS_KEY_TO_LABEL: Record<string, string> = {
  vivity: 'Clareon Vivity (EDOF)',
  panoptix: 'PanOptix Pro (Trifocal)',
  puresee: 'TECNIS PureSee (Refractive EDOF)',
  monofocal: 'Standard Monofocal',
};

function formatPhone(val: string): string {
  if (val.startsWith('+')) return val.replace(/[^\d+\s()-]/g, '').slice(0, 25);
  const digits = val.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
}

interface QuizResultQuickBookProps {
  result: LensResult;
  answers: string[];
  onOpenFullForm: () => void;
}

export default function QuizResultQuickBook({
  result,
  answers,
  onOpenFullForm,
}: QuizResultQuickBookProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [officeIdx, setOfficeIdx] = useState(0);
  const [officePhone, setOfficePhone] = useState({
    display: OFFICES[0].phone,
    href: OFFICES[0].href,
  });
  const [officeStatus, setOfficeStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: false,
    badgeText: '',
    shortStatus: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const syncOffice = () => {
      setOfficeStatus(getNjOfficeStatus());
      const ctx = getOfficeContext();
      if (ctx.city === 'Denville') setOfficeIdx(1);
      else if (ctx.city === 'Newark') setOfficeIdx(2);
      else setOfficeIdx(0);
      setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
      applyStoredGoogleForwardingNumbers();
    };
    syncOffice();
    window.addEventListener('mec-forwarded-number', syncOffice);
    window.addEventListener('mec-office-change', syncOffice);
    return () => {
      window.removeEventListener('mec-forwarded-number', syncOffice);
      window.removeEventListener('mec-office-change', syncOffice);
    };
  }, []);

  const selectedOffice = OFFICES[officeIdx];
  const lensLabel = LENS_KEY_TO_LABEL[result.key] || result.name;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const cleanedName = fullName.trim().replace(/\s+/g, ' ');
    const spaceIdx = cleanedName.indexOf(' ');
    const firstName = spaceIdx === -1 ? cleanedName : cleanedName.slice(0, spaceIdx);
    const lastName = spaceIdx === -1 ? '' : cleanedName.slice(spaceIdx + 1);

    const validation = validateConsultationBooking(
      {
        firstName,
        lastName,
        phone: phone.trim(),
        email: '',
        preferredContact: 'phone',
        location: selectedOffice.value,
        lens: lensLabel,
      },
      { requireEmail: false, requireLastName: false }
    );
    if (validation.firstName || validation.lastName) {
      setError('Please enter your full name.');
      return;
    }
    if (validation.phone) {
      setError(validation.phone);
      return;
    }

    setLoading(true);
    setError(null);
    trackEvent({
      action: 'quiz_schedule_now_click',
      category: 'Conversion',
      label: `Quiz Inline Submit: ${result.name}`,
    });

    const tracking = getTrackingParams();
    const quizNote = `Hero Quiz Inline Match: ${result.name} (${answers.join(' → ')})`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const formData = new URLSearchParams();
      formData.append('form-name', 'consultation');
      formData.append('bot-field', '');
      formData.append('name', cleanedName);
      formData.append('firstName', firstName);
      formData.append('lastName', lastName);
      formData.append('email', '');
      formData.append('phone', phone.trim());
      formData.append('preferredContact', 'phone');
      formData.append('location', selectedOffice.value);
      formData.append('lens', lensLabel);
      formData.append('quizResult', result.key);
      formData.append('message', quizNote);
      if (tracking.gclid) formData.append('gclid', tracking.gclid);
      if (tracking.wbraid) formData.append('wbraid', tracking.wbraid);
      if (tracking.gbraid) formData.append('gbraid', tracking.gbraid);
      if (tracking.utm_source) formData.append('utmSource', tracking.utm_source);
      if (tracking.utm_medium) formData.append('utmMedium', tracking.utm_medium);
      if (tracking.utm_campaign) formData.append('utmCampaign', tracking.utm_campaign);
      if (tracking.utm_term) formData.append('utmTerm', tracking.utm_term);
      if (tracking.utm_content) formData.append('utmContent', tracking.utm_content);
      if (tracking.landing_page) formData.append('landingPage', tracking.landing_page);
      if (tracking.referrer) formData.append('referrer', tracking.referrer);

      const [netlifyRes, apiRes] = await Promise.allSettled([
        fetch('/__forms.html', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          signal: controller.signal,
          body: formData.toString(),
        }),
        fetch('/api/book-consultation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            firstName,
            lastName,
            email: '',
            phone: phone.trim(),
            preferredContact: 'phone',
            location: selectedOffice.value,
            lens: lensLabel,
            quizResult: result.key,
            message: quizNote,
            gclid: tracking.gclid,
            wbraid: tracking.wbraid,
            gbraid: tracking.gbraid,
            utmSource: tracking.utm_source,
            utmMedium: tracking.utm_medium,
            utmCampaign: tracking.utm_campaign,
            utmTerm: tracking.utm_term,
            utmContent: tracking.utm_content,
            landingPage: tracking.landing_page,
            referrer: tracking.referrer,
          }),
        }),
      ]);
      clearTimeout(timeoutId);

      const isLocalDev =
        window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const netlifyOk = netlifyRes.status === 'fulfilled' && netlifyRes.value.ok;
      let apiDelivered = false;
      if (apiRes.status === 'fulfilled' && apiRes.value.ok) {
        try {
          const data = (await apiRes.value.json()) as { delivered?: boolean };
          apiDelivered = Boolean(data?.delivered) || isLocalDev;
        } catch {
          apiDelivered = isLocalDev;
        }
      }

      if (netlifyOk || apiDelivered) {
        setSubmitted(true);
        trackConsultationBooking(selectedOffice.value, lensLabel, result.key, {
          phone: phone.trim(),
          firstName,
          lastName,
        });
      } else {
        setError(`Unable to submit right now. Please call ${officePhone.display} directly.`);
      }
    } catch {
      clearTimeout(timeoutId);
      setError(`Connection issue. Please try again or call ${officePhone.display}.`);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-emerald-500/10 border border-emerald-500/35 p-4 text-center space-y-2"
      >
        <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-300">
          <Icon name="CheckCircleIcon" size={18} className="text-emerald-400 shrink-0" />
          <span>{result.name} Evaluation Request Received</span>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Our {selectedOffice.label} coordinator will call{' '}
          {officeStatus.isSameDayCallback ? 'shortly' : 'first thing next business morning'} to
          confirm your time and verify Medicare benefits.
        </p>
        <a
          key={officePhone.href}
          href={officePhone.href}
          suppressHydrationWarning
          onClick={(e) =>
            trackPhoneClick(
              'Quiz Inline Confirmation Call',
              extractDialedPhone(e.currentTarget, officePhone.display)
            )
          }
          className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-primary hover:underline min-h-[44px] px-2 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" size={13} />
          <span>
            Need a time right now? Call{' '}
            <span suppressHydrationWarning className="tabular-nums">
              {officePhone.display}
            </span>
          </span>
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl bg-[#0a0e18]/90 border border-primary/35 p-3.5 space-y-2.5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <p className="text-sm font-bold text-white">Lock In Your {result.name} Evaluation</p>
        {officeStatus.badgeText && (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${officeStatus.isOpen ? 'bg-emerald-400' : 'bg-primary'}`}
              aria-hidden="true"
            />
            <span>
              {officeStatus.isSameDayCallback
                ? officeStatus.shortStatus.includes('8 AM')
                  ? 'Same-Day Callback (8 AM–4 PM ET)'
                  : 'Same-Day Callback (9 AM–5 PM ET)'
                : 'Next-Morning Callback'}
            </span>
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label
            htmlFor="quickbook-fullName"
            className="block text-xs sm:text-[13px] font-bold text-white mb-1"
          >
            Full Name *
          </label>
          <input
            id="quickbook-fullName"
            type="text"
            autoComplete="name"
            autoCapitalize="words"
            placeholder="Jane Smith"
            value={fullName}
            required
            aria-invalid={error && !fullName.trim() ? 'true' : 'false'}
            aria-describedby={error ? 'quickbook-error' : undefined}
            onChange={(e) => {
              setFullName(e.target.value);
              if (error) setError(null);
            }}
            className={`w-full px-3 py-2.5 ${styles.premiumInput} rounded-xl text-base sm:text-[15px] min-h-[44px] focus:outline-none`}
          />
        </div>
        <div>
          <label
            htmlFor="quickbook-phone"
            className="block text-xs sm:text-[13px] font-bold text-white mb-1"
          >
            Phone Number *
          </label>
          <input
            id="quickbook-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(973) 555-0123"
            value={phone}
            required
            aria-invalid={error && phone.trim().length < 7 ? 'true' : 'false'}
            aria-describedby={error ? 'quickbook-error' : undefined}
            onChange={(e) => {
              setPhone(formatPhone(e.target.value));
              if (error) setError(null);
            }}
            className={`w-full px-3 py-2.5 ${styles.premiumInput} rounded-xl text-base sm:text-[15px] min-h-[44px] focus:outline-none`}
          />
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label="Preferred office location"
        className="grid grid-cols-3 gap-1.5"
      >
        {OFFICES.map((office, idx) => (
          <button
            id={`quickbook-office-${idx}`}
            key={office.label}
            type="button"
            role="radio"
            aria-checked={officeIdx === idx}
            tabIndex={officeIdx === idx ? 0 : -1}
            onKeyDown={(e) => {
              if (
                e.key === 'ArrowRight' ||
                e.key === 'ArrowDown' ||
                e.key === 'ArrowLeft' ||
                e.key === 'ArrowUp'
              ) {
                e.preventDefault();
                const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
                const nextIdx = (idx + step + OFFICES.length) % OFFICES.length;
                setOfficeIdx(nextIdx);
                setUrlLocationParam(OFFICES[nextIdx].label);
                const ctx = getOfficeContext();
                setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
                applyStoredGoogleForwardingNumbers();
                requestAnimationFrame(() =>
                  document.getElementById(`quickbook-office-${nextIdx}`)?.focus()
                );
              }
            }}
            onClick={() => {
              setOfficeIdx(idx);
              setUrlLocationParam(office.label);
              const ctx = getOfficeContext();
              setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
              applyStoredGoogleForwardingNumbers();
            }}
            className={`min-h-[44px] rounded-xl border text-xs sm:text-[13px] font-bold transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              officeIdx === idx
                ? 'bg-gradient-to-b from-primary/25 to-primary/10 border-primary text-white'
                : 'bg-slate-900/80 border-white/15 text-slate-200 hover:border-primary/50'
            }`}
          >
            {office.label}
          </button>
        ))}
      </div>

      {error && (
        <p id="quickbook-error" role="alert" className="text-[13px] text-red-300 font-medium">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        aria-busy={loading}
        className="btn-premium-primary w-full rounded-full pl-5 pr-2 py-2 min-h-[50px] flex items-center justify-between gap-2 text-sm sm:text-base font-extrabold leading-snug whitespace-normal disabled:opacity-60 touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <span className="text-left">
          {loading ? 'Reserving Request...' : `Reserve My ${result.name} Evaluation`}
        </span>
        <span
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Icon
            name="ArrowRightIcon"
            size={16}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs sm:text-[13px] text-slate-200">
        {officeStatus.isOpen ? (
          <a
            key={`inline-${officePhone.href}`}
            href={officePhone.href}
            suppressHydrationWarning
            onClick={(e) =>
              trackPhoneClick(
                'Quiz Inline Direct Call',
                extractDialedPhone(e.currentTarget, officePhone.display)
              )
            }
            className="inline-flex items-center gap-1 font-semibold text-[#F5E4C3] hover:text-primary hover:underline min-h-[44px] px-1 rounded-lg touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <Icon name="PhoneIcon" size={13} className="text-primary shrink-0" />
            <span className="tabular-nums">
              Or call <span suppressHydrationWarning>{officePhone.display}</span>
            </span>
          </a>
        ) : (
          <span>Medicare check included · Zero pressure</span>
        )}
        <button
          type="button"
          onClick={onOpenFullForm}
          className="text-primary hover:underline font-semibold min-h-[44px] px-1.5 rounded-lg touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          Email / Notes &rarr;
        </button>
      </div>
    </form>
  );
}
