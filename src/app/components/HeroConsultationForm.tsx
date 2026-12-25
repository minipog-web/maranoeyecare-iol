'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import styles from './BookingSection.module.css';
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
  getSessionTrackingParams,
  getTrackingParams,
  setUrlLocationParam,
  type NjOfficeStatus,
  type OfficeCity,
} from '@/lib/tracking-params';
import { validateConsultationBooking } from '@/lib/validation';
import { getPreferredScrollBehavior, smoothScrollToElement } from '@/lib/ui';

const OFFICES = [
  {
    label: 'Livingston',
    value: 'Livingston Office (200 South Orange Ave)',
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
  },
  {
    label: 'Denville',
    value: 'Denville Office (16 Pocono Rd)',
    phoneDisplay: '(973) 625-7970',
    phoneHref: 'tel:9736257970',
  },
  {
    label: 'Newark',
    value: 'Newark Office (306 Martin L. King Blvd)',
    phoneDisplay: '(973) 877-5534',
    phoneHref: 'tel:9738775534',
  },
];

const CONTACT_METHODS = [
  { value: 'phone', label: 'Call' },
  { value: 'text', label: 'Text' },
  { value: 'email', label: 'Email' },
];

const LENS_KEY_TO_LABEL: Record<string, string> = {
  vivity: 'Clareon Vivity (EDOF)',
  panoptix: 'PanOptix Pro (Trifocal)',
  puresee: 'TECNIS PureSee (Refractive EDOF)',
  monofocal: 'Standard Monofocal',
};

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: string;
  location: string;
  lens: string;
  message: string;
}

interface HeroConsultationFormProps {
  embedded?: boolean;
  externalLensKey?: string | null;
  externalQuizNote?: string;
  matchedAnswers?: string[];
  defaultCity?: OfficeCity;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  sourceTag?: string;
  idPrefix?: string;
}

function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const cleaned = fullName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return { firstName: '', lastName: '' };
  const spaceIdx = cleaned.indexOf(' ');
  if (spaceIdx === -1) return { firstName: cleaned, lastName: '' };
  return {
    firstName: cleaned.slice(0, spaceIdx),
    lastName: cleaned.slice(spaceIdx + 1),
  };
}

export default function HeroConsultationForm({
  embedded = false,
  externalLensKey = null,
  externalQuizNote = '',
  matchedAnswers = [],
  defaultCity,
  heading,
  subheading,
  submitLabel,
  sourceTag = 'Hero Consultation Form',
  idPrefix = 'hero',
}: HeroConsultationFormProps) {
  const defaultOfficeIdx = defaultCity === 'Denville' ? 1 : defaultCity === 'Newark' ? 2 : 0;
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    preferredContact: 'phone',
    location: OFFICES[defaultOfficeIdx].value,
    lens: '',
    message: '',
  });
  const [isPaidSession, setIsPaidSession] = useState(false);
  const [formStarted, setFormStarted] = useState(false);
  const [officeStatus, setOfficeStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: false,
    badgeText: '',
    shortStatus: '',
  });
  const [officePhone, setOfficePhone] = useState({
    display: OFFICES[defaultOfficeIdx].phoneDisplay,
    href: OFFICES[defaultOfficeIdx].phoneHref,
  });
  const [showNotes, setShowNotes] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [quizResult, setQuizResult] = useState<string | null>(null);

  useEffect(() => {
    const syncForwardedPhone = () => {
      const ctx = getOfficeContext();
      setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
    };
    window.addEventListener('mec-forwarded-number', syncForwardedPhone);
    return () => window.removeEventListener('mec-forwarded-number', syncForwardedPhone);
  }, []);

  useEffect(() => {
    const officeCtx = getOfficeContext();
    setIsPaidSession(Boolean(officeCtx.isPaid));
    setOfficeStatus(getNjOfficeStatus());
    setOfficePhone({ display: officeCtx.phoneDisplay, href: officeCtx.phoneHref });
    applyStoredGoogleForwardingNumbers();

    if (defaultCity) {
      const idx = defaultCity === 'Denville' ? 1 : defaultCity === 'Newark' ? 2 : 0;
      setForm((prev) => ({ ...prev, location: OFFICES[idx].value }));
    } else if (officeCtx.city === 'Denville') {
      setForm((prev) => ({ ...prev, location: OFFICES[1].value }));
    } else if (officeCtx.city === 'Newark' && !officeCtx.isPaid) {
      setForm((prev) => ({ ...prev, location: OFFICES[2].value }));
    } else if (officeCtx.city === 'Livingston') {
      setForm((prev) => ({ ...prev, location: OFFICES[0].value }));
    }

    const handleSelectLens = (e: Event) => {
      const lensKey = (e as CustomEvent).detail as string;
      const label = LENS_KEY_TO_LABEL[lensKey];
      if (label) {
        setForm((prev) => ({ ...prev, lens: label }));
        setQuizResult(lensKey);
      }
    };

    let preselectedFromStorage = false;
    try {
      const stored = sessionStorage.getItem('preselect-lens');
      if (stored && LENS_KEY_TO_LABEL[stored]) {
        setForm((prev) => ({ ...prev, lens: LENS_KEY_TO_LABEL[stored] }));
        setQuizResult(stored);
        preselectedFromStorage = true;
      }
    } catch {
      // ignore storage errors
    }

    // If arriving from a Google Ads keyword (utm_term, persisted across routes), preselect the matching lens
    if (!preselectedFromStorage) {
      const tracking = getSessionTrackingParams();
      const params = new URLSearchParams(window.location.search);
      const utmTerm = (
        tracking.utm_term ||
        params.get('utm_term') ||
        params.get('keyword') ||
        ''
      ).toLowerCase();
      const matchedKey = utmTerm.includes('vivity')
        ? 'vivity'
        : utmTerm.includes('panoptix')
          ? 'panoptix'
          : utmTerm.includes('puresee')
            ? 'puresee'
            : null;
      if (matchedKey && LENS_KEY_TO_LABEL[matchedKey]) {
        setForm((prev) => (prev.lens ? prev : { ...prev, lens: LENS_KEY_TO_LABEL[matchedKey] }));
      }
    }

    window.addEventListener('select-lens', handleSelectLens);
    return () => window.removeEventListener('select-lens', handleSelectLens);
  }, [defaultCity]);

  useEffect(() => {
    if (externalLensKey && LENS_KEY_TO_LABEL[externalLensKey]) {
      setForm((prev) => ({ ...prev, lens: LENS_KEY_TO_LABEL[externalLensKey] }));
      setQuizResult(externalLensKey);
    }
  }, [externalLensKey]);

  const formatPhone = (val: string): string => {
    if (val.startsWith('+')) return val.replace(/[^\d+\s()-]/g, '').slice(0, 25);
    const digits = val.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  const fireFormStartOnce = (fieldName: string) => {
    if (formStarted) return;
    setFormStarted(true);
    trackEvent({
      action: 'form_start',
      category: 'Conversion',
      label: `${sourceTag} (${fieldName})`,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    fireFormStartOnce(name);
    const nextVal = name === 'phone' ? formatPhone(value) : value;
    setForm((prev) => ({ ...prev, [name]: nextVal }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    const { firstName, lastName } = splitFullName(form.fullName);
    const isEmailPreferred = form.preferredContact === 'email';
    const validationErrors = validateConsultationBooking(
      {
        firstName,
        lastName,
        phone: form.phone,
        preferredContact: form.preferredContact,
        location: form.location,
        lens: form.lens,
        message: form.message,
        email: form.email,
      },
      { requireEmail: isEmailPreferred, requireLastName: false }
    );

    const mappedErrors: Record<string, string> = { ...validationErrors };
    if (validationErrors.firstName || validationErrors.lastName) {
      mappedErrors.fullName = 'Please enter your full name.';
      delete mappedErrors.firstName;
      delete mappedErrors.lastName;
    }

    if (Object.keys(mappedErrors).length > 0) {
      setErrors(mappedErrors);
      const firstErrorField = ['fullName', 'phone', 'email', 'location'].find(
        (key) => mappedErrors[key]
      );
      if (firstErrorField) {
        const targetId =
          firstErrorField === 'location'
            ? `${idPrefix}-office-0`
            : `${idPrefix}-${firstErrorField}`;
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: 'center' });
          (el as HTMLElement).focus?.({ preventScroll: true });
        }
      }
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    const trimmed = {
      fullName: form.fullName.trim().replace(/\s+/g, ' '),
      firstName,
      lastName,
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };
    const tracking = getTrackingParams();
    const combinedMessage = [externalQuizNote, trimmed.message].filter(Boolean).join(' | ');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const formData = new URLSearchParams();
      formData.append('form-name', 'consultation');
      formData.append('bot-field', '');
      formData.append('name', trimmed.fullName);
      formData.append('firstName', trimmed.firstName);
      formData.append('lastName', trimmed.lastName);
      formData.append('email', trimmed.email);
      formData.append('phone', trimmed.phone);
      formData.append('preferredContact', form.preferredContact || 'phone');
      formData.append('location', form.location);
      formData.append('lens', form.lens || 'Not specified');
      if (quizResult) formData.append('quizResult', quizResult);
      if (combinedMessage) formData.append('message', combinedMessage);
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

      const jsonPayload = {
        firstName: trimmed.firstName,
        lastName: trimmed.lastName,
        email: trimmed.email,
        phone: trimmed.phone,
        preferredContact: form.preferredContact || 'phone',
        location: form.location,
        lens: form.lens || 'Not specified',
        quizResult: quizResult || undefined,
        message: combinedMessage || undefined,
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
      };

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
          body: JSON.stringify(jsonPayload),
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
      const anyOk = netlifyOk || apiDelivered;

      if (anyOk) {
        setSubmitted(true);
        requestAnimationFrame(() => {
          const bookingCard = document.getElementById('booking');
          const header =
            document.querySelector<HTMLElement>('[data-header-bar]') ||
            document.querySelector<HTMLElement>('header');
          const headerHeight = header ? header.getBoundingClientRect().height : 80;
          if (bookingCard && bookingCard.getBoundingClientRect().top < headerHeight + 8) {
            smoothScrollToElement('booking');
          }
        });
        trackConsultationBooking(form.location, form.lens || 'No lens selected', quizResult, {
          ...(trimmed.email ? { email: trimmed.email } : {}),
          phone: trimmed.phone,
          firstName: trimmed.firstName,
          lastName: trimmed.lastName,
        });
      } else {
        setErrorMessage(
          `Unable to submit right now. Please try again or call ${officePhone.display} directly.`
        );
      }
    } catch {
      clearTimeout(timeoutId);
      setErrorMessage(
        `Connection issue. Please try again or call ${officePhone.display} directly.`
      );
    } finally {
      setLoading(false);
    }
  };

  const visibleOffices =
    isPaidSession && defaultCity !== 'Newark'
      ? OFFICES.filter((o) => o.label !== 'Newark')
      : OFFICES;

  // 16px (text-base) on mobile prevents iOS Safari forced viewport auto-zoom on input focus
  const inputClass = `w-full px-3.5 py-2.5 ${styles.premiumInput} rounded-xl text-base sm:text-[15px] focus:outline-none min-h-[46px] sm:min-h-[44px] touch-manipulation`;
  const labelClass =
    'block text-xs sm:text-[13px] font-bold text-white mb-1.5 uppercase tracking-[0.06em] sm:tracking-[0.08em]';

  const content = (
    <>
      {!embedded && (
        <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-primary/70 to-transparent pointer-events-none" />
      )}

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center text-center py-8 sm:py-10"
        >
          <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(197,160,89,0.28)]">
            <Icon name="CheckCircleIcon" size={32} className="text-primary" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-white mb-2">
            Your Evaluation Request Is In
          </h2>
          <p className="text-sm text-slate-200/90 leading-relaxed max-w-sm">
            Our New Jersey surgical coordinator will reach out{' '}
            {officeStatus.isSameDayCallback ? 'shortly' : 'first thing next business morning'} to
            confirm your preferred time with Dr. Marano or Dr. Raouf.
          </p>
          <a
            key={officePhone.href}
            href={officePhone.href}
            suppressHydrationWarning
            onClick={(e) =>
              trackPhoneClick(
                'Hero Form Confirmation Call',
                extractDialedPhone(e.currentTarget, officePhone.display)
              )
            }
            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline min-h-[44px] px-3 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <Icon name="PhoneIcon" size={15} />
            <span>
              Want to pick your time now? Call{' '}
              <span suppressHydrationWarning>{officePhone.display}</span>
            </span>
          </a>
        </div>
      ) : (
        <>
          <div className="mb-3.5">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-white leading-tight">
              {heading || 'Book Your 1-on-1 MD Consultation'}
            </h2>
            <p className="text-[13px] sm:text-sm text-slate-200 mt-0.5">
              {subheading ||
                'Unhurried exam with Dr. Marano or Dr. Raouf · Written cost summary upfront'}
            </p>
          </div>

          {form.lens && (
            <div className="mb-3 px-3.5 py-2.5 rounded-xl bg-primary/15 border border-primary/35 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-primary font-semibold min-w-0 break-words flex items-start sm:items-center gap-1.5">
                  <Icon
                    name="SparklesIcon"
                    size={14}
                    className="text-primary shrink-0 mt-0.5 sm:mt-0"
                  />
                  <span className="min-w-0">
                    Saved Lens Profile: <strong className="text-white">{form.lens}</strong>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, lens: '' }))}
                  className="text-slate-200 hover:text-white text-xs font-semibold underline min-h-[44px] px-2.5 rounded-lg hover:bg-white/10 transition-colors shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  Clear
                </button>
              </div>
              {matchedAnswers.length > 0 && (
                <p className="text-xs text-slate-200 leading-snug">
                  Priorities: {matchedAnswers.join(' · ')}
                </p>
              )}
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="mb-3 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-xs text-red-200"
            >
              {errorMessage}
            </div>
          )}

          <form
            name="consultation"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="space-y-3"
            noValidate
          >
            <input type="hidden" name="form-name" value="consultation" />
            <p className="hidden" aria-hidden="true">
              <label>
                Don&apos;t fill this out if you&apos;re human:{' '}
                <input name="bot-field" tabIndex={-1} />
              </label>
            </p>

            {/* Full Name (Single Low-Friction Input) */}
            <div>
              <label htmlFor={`${idPrefix}-fullName`} className={labelClass}>
                Full Name *
              </label>
              <input
                id={`${idPrefix}-fullName`}
                name="fullName"
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                value={form.fullName}
                onFocus={() => fireFormStartOnce('fullName')}
                onChange={handleChange}
                placeholder="Jane Smith"
                maxLength={100}
                required
                aria-invalid={errors.fullName ? 'true' : 'false'}
                aria-describedby={errors.fullName ? `${idPrefix}-fullName-error` : undefined}
                className={`${inputClass} ${errors.fullName ? 'border-red-500/60' : ''}`}
              />
              {errors.fullName && (
                <p
                  id={`${idPrefix}-fullName-error`}
                  role="alert"
                  className="text-red-300 text-[13px] font-medium mt-1"
                >
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Phone + Contact Preference */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
              <div className="sm:col-span-7">
                <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
                  Phone Number *
                </label>
                <input
                  id={`${idPrefix}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  enterKeyHint="done"
                  value={form.phone}
                  onFocus={() => fireFormStartOnce('phone')}
                  onChange={handleChange}
                  placeholder="(973) 555-0123"
                  maxLength={25}
                  required
                  aria-invalid={errors.phone ? 'true' : 'false'}
                  aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
                  className={`${inputClass} ${errors.phone ? 'border-red-500/60' : ''}`}
                />
                {errors.phone && (
                  <p
                    id={`${idPrefix}-phone-error`}
                    role="alert"
                    className="text-red-300 text-[13px] font-medium mt-1"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="sm:col-span-5">
                <span id={`${idPrefix}-contact-label`} className={labelClass}>
                  Contact Via
                </span>
                <div
                  role="radiogroup"
                  aria-labelledby={`${idPrefix}-contact-label`}
                  className="grid grid-cols-3 gap-1.5"
                >
                  {CONTACT_METHODS.map((m, idx) => {
                    const checked = form.preferredContact === m.value;
                    return (
                      <button
                        id={`${idPrefix}-contact-${m.value}`}
                        key={m.value}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        tabIndex={checked ? 0 : -1}
                        onKeyDown={(e) => {
                          if (
                            e.key === 'ArrowRight' ||
                            e.key === 'ArrowDown' ||
                            e.key === 'ArrowLeft' ||
                            e.key === 'ArrowUp'
                          ) {
                            e.preventDefault();
                            const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
                            const nextIdx =
                              (idx + step + CONTACT_METHODS.length) % CONTACT_METHODS.length;
                            const nextMethod = CONTACT_METHODS[nextIdx];
                            setForm((prev) => ({ ...prev, preferredContact: nextMethod.value }));
                            requestAnimationFrame(() =>
                              document
                                .getElementById(`${idPrefix}-contact-${nextMethod.value}`)
                                ?.focus()
                            );
                          }
                        }}
                        onClick={() => setForm((prev) => ({ ...prev, preferredContact: m.value }))}
                        className={`min-h-[44px] rounded-xl border text-xs sm:text-[13px] font-bold transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                          checked
                            ? 'bg-gradient-to-b from-primary/25 to-primary/10 border-primary text-white shadow-[inset_0_1px_0_rgba(255,243,214,0.25),0_4px_14px_rgba(197,160,89,0.2)]'
                            : 'bg-slate-900/80 border-white/15 text-slate-200 hover:border-primary/50'
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Conditional Email Input when user selects Email contact method */}
            {form.preferredContact === 'email' && (
              <div>
                <label htmlFor={`${idPrefix}-email`} className={labelClass}>
                  Email Address *
                </label>
                <input
                  id={`${idPrefix}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoCapitalize="none"
                  autoComplete="email"
                  enterKeyHint="done"
                  value={form.email}
                  onFocus={() => fireFormStartOnce('email')}
                  onChange={handleChange}
                  placeholder="jane.smith@example.com"
                  maxLength={100}
                  required
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
                  className={`${inputClass} ${errors.email ? 'border-red-500/60' : ''}`}
                />
                {errors.email && (
                  <p
                    id={`${idPrefix}-email-error`}
                    role="alert"
                    className="text-red-300 text-[13px] font-medium mt-1"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
            )}

            {/* Preferred Office Location */}
            <div>
              <span id={`${idPrefix}-office-label`} className={labelClass}>
                Preferred Office Location *
              </span>
              <div
                role="radiogroup"
                aria-labelledby={`${idPrefix}-office-label`}
                aria-invalid={errors.location ? 'true' : 'false'}
                aria-describedby={errors.location ? `${idPrefix}-location-error` : undefined}
                className={`grid gap-2 ${visibleOffices.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}
              >
                {visibleOffices.map((office, idx) => {
                  const selected = form.location === office.value;
                  return (
                    <button
                      id={`${idPrefix}-office-${idx}`}
                      key={office.label}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      tabIndex={selected ? 0 : -1}
                      onKeyDown={(e) => {
                        if (
                          e.key === 'ArrowRight' ||
                          e.key === 'ArrowDown' ||
                          e.key === 'ArrowLeft' ||
                          e.key === 'ArrowUp'
                        ) {
                          e.preventDefault();
                          const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
                          const nextIdx =
                            (idx + step + visibleOffices.length) % visibleOffices.length;
                          const nextOffice = visibleOffices[nextIdx];
                          setForm((prev) => ({ ...prev, location: nextOffice.value }));
                          setUrlLocationParam(nextOffice.label);
                          const ctx = getOfficeContext();
                          setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
                          applyStoredGoogleForwardingNumbers();
                          if (errors.location) setErrors((prev) => ({ ...prev, location: '' }));
                          requestAnimationFrame(() =>
                            document.getElementById(`${idPrefix}-office-${nextIdx}`)?.focus()
                          );
                        }
                      }}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, location: office.value }));
                        setUrlLocationParam(office.label);
                        const ctx = getOfficeContext();
                        setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
                        applyStoredGoogleForwardingNumbers();
                        if (errors.location) setErrors((prev) => ({ ...prev, location: '' }));
                      }}
                      className={`min-h-[44px] px-1.5 sm:px-2 py-2 rounded-xl border text-xs sm:text-[13px] font-bold flex items-center justify-center gap-1 sm:gap-1.5 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                        selected
                          ? 'bg-gradient-to-b from-primary/25 to-primary/10 border-primary text-white shadow-[inset_0_1px_0_rgba(255,243,214,0.25),0_4px_14px_rgba(197,160,89,0.2)]'
                          : 'bg-slate-900/80 border-white/15 text-slate-200 hover:border-primary/50'
                      }`}
                    >
                      <Icon
                        name="MapPinIcon"
                        size={13}
                        className={`hidden sm:block shrink-0 ${selected ? 'text-primary' : 'text-primary/70'}`}
                      />
                      <span>{office.label}</span>
                    </button>
                  );
                })}
              </div>
              {errors.location && (
                <p
                  id={`${idPrefix}-location-error`}
                  role="alert"
                  className="text-red-300 text-[13px] font-medium mt-1"
                >
                  {errors.location}
                </p>
              )}
            </div>

            {/* Optional Notes Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowNotes((prev) => !prev)}
                aria-expanded={showNotes}
                aria-controls={`${idPrefix}-message`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent transition-colors min-h-[44px] py-2 px-1 rounded-lg touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name={showNotes ? 'ChevronUpIcon' : 'PlusCircleIcon'} size={14} />
                <span>
                  {showNotes ? 'Hide optional notes' : 'Add questions or notes (optional)'}
                </span>
              </button>
              {showNotes && (
                <textarea
                  id={`${idPrefix}-message`}
                  name="message"
                  aria-label="Optional questions or notes"
                  rows={2}
                  maxLength={1000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Questions about lenses, astigmatism, or Medicare coverage..."
                  className={`${inputClass} mt-1.5 resize-none`}
                />
              )}
            </div>

            {/* Live Office Callback Status Indicator */}
            {officeStatus.badgeText && (
              <div className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs sm:text-[13px] font-semibold text-slate-200 text-center">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    officeStatus.isOpen
                      ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                      : 'bg-primary shadow-[0_0_8px_rgba(197,160,89,0.85)]'
                  }`}
                  aria-hidden="true"
                />
                <span>{officeStatus.badgeText}</span>
              </div>
            )}

            {/* Primary Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              aria-busy={loading}
              className="btn-premium-primary w-full rounded-full pl-5 pr-2 py-2 min-h-[52px] flex items-center justify-between gap-2 text-sm sm:text-base font-extrabold leading-snug whitespace-normal disabled:opacity-60 disabled:cursor-not-allowed touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
            >
              <span className="text-left">
                {loading ? 'Sending Request...' : submitLabel || 'Book My 1-on-1 MD Consult'}
              </span>
              {loading ? (
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <span className="w-4 h-4 border-2 border-[#050608]/30 border-t-[#050608] rounded-full animate-spin" />
                </span>
              ) : (
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Icon
                    name="ArrowRightIcon"
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              )}
            </button>

            <p className="text-center text-xs sm:text-[13px] text-slate-200 font-medium leading-relaxed pt-1 whitespace-normal">
              Written Medicare &amp; benefit check included · Zero sales pressure · HIPAA Protected
            </p>
            <div className="text-center pt-0.5">
              <a
                key={officePhone.href}
                href={officePhone.href}
                suppressHydrationWarning
                onClick={(e) =>
                  trackPhoneClick(
                    'Hero Form Direct Call',
                    extractDialedPhone(e.currentTarget, officePhone.display)
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs sm:text-[13px] font-semibold text-primary hover:text-accent hover:underline transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="PhoneIcon" size={13} className="shrink-0" />
                <span>
                  Prefer to speak now? Call{' '}
                  <span suppressHydrationWarning className="tabular-nums">
                    {officePhone.display}
                  </span>
                </span>
              </a>
            </div>
          </form>
        </>
      )}
    </>
  );

  return content;
}
