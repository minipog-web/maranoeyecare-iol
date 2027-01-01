'use client';

import React, { useState } from 'react';
import CataractReviewStrip from '@/components/CataractReviewStrip';
import Icon from '@/components/ui/AppIcon';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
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
  getTrackingParams,
  setUrlLocationParam,
  type NjOfficeStatus,
  type OfficeCity,
} from '@/lib/tracking-params';
import { validateConsultationBooking } from '@/lib/validation';
import { parseSelectLensEventDetail, readStoredQuizSelection } from '@/lib/lens-quiz-data';
import {
  getPreferredScrollBehavior,
  handleHorizontalTabKeyDown,
  renderFootnoteText,
  smoothScrollToElement,
} from '@/lib/ui';

const locations = [
  'Livingston Office (200 South Orange Ave)',
  'Denville Office (16 Pocono Rd)',
  'Newark Office (306 Martin L. King Blvd)',
];

const offices = [
  {
    city: 'Livingston',
    badge: 'Livingston (Essex Co.)',
    phone: '(973) 322-0100',
    address: '200 South Orange Ave, Suite 209, Livingston, NJ 07039',
    mapsUrl: 'https://maps.google.com/?q=200+South+Orange+Ave+Suite+209+Livingston+NJ+07039',
  },
  {
    city: 'Denville',
    badge: 'Denville (Morris Co.)',
    phone: '(973) 625-7970',
    address: '16 Pocono Rd, Suite 301, Denville, NJ 07834',
    mapsUrl: 'https://maps.google.com/?q=16+Pocono+Rd+Suite+301+Denville+NJ+07834',
  },
  {
    city: 'Newark',
    badge: 'Newark (Essex Co.)',
    phone: '(973) 877-5534',
    address: '306 Martin L. King Blvd, Newark, NJ 07102',
    mapsUrl: 'https://maps.google.com/?q=306+Martin+L.+King+Blvd+Newark+NJ+07102',
  },
];

const lensOptions = [
  'Not sure yet (need guidance)',
  'PanOptix Pro (Trifocal)',
  'Clareon Vivity (EDOF)',
  'TECNIS PureSee (Refractive EDOF)',
  'Standard Monofocal',
];

const contactMethods = [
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
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredContact: string;
  location: string;
  lens: string;
  message: string;
}

const whatHappensNext = [
  {
    step: '1',
    icon: 'ClipboardDocumentCheckIcon',
    title: '30-Second Request',
    desc: 'Name, phone, and preferred NJ office. No email or medical records required.',
  },
  {
    step: '2',
    icon: 'PhoneIcon',
    title: 'Same-Day Call (Mon–Thu 9–5, Fri 8–4)',
    desc: 'Our NJ coordinator calls the same day for requests submitted before closing (Mon–Thu 9 AM–5 PM, Fri 8 AM–4 PM ET, excluding major holidays) or first thing next business morning to lock in a time and verify benefits.',
  },
  {
    step: '3',
    icon: 'ChatBubbleLeftRightIcon',
    title: '1-on-1 Surgeon Exam & 3D Scan',
    desc: 'Dr. Marano or Dr. Raouf examines your cornea and cataract and gives candid, zero-pressure guidance.',
  },
];

interface BookingSectionProps {
  bookingHeadline?: string;
  bookingUrgencyTitle?: string;
  bookingUrgencyText?: string;
  preselectedLens?: 'vivity' | 'panoptix' | 'puresee' | 'monofocal';
  sectionId?: string;
  defaultOffice?: OfficeCity;
  lockUrlLocationParam?: boolean;
  initialReviews?: GoogleReviewsSummary;
}

const OFFICE_CITY_TO_INDEX: Record<OfficeCity, number> = {
  Livingston: 0,
  Denville: 1,
  Newark: 2,
};

export default function BookingSection({
  bookingHeadline,
  bookingUrgencyTitle,
  bookingUrgencyText,
  preselectedLens,
  sectionId = 'booking',
  defaultOffice,
  lockUrlLocationParam = false,
  initialReviews,
}: BookingSectionProps) {
  const initialOfficeIdx = defaultOffice ? OFFICE_CITY_TO_INDEX[defaultOffice] : 0;
  const [form, setForm] = useState<FormState>(() => {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      preferredContact: 'phone',
      location: locations[initialOfficeIdx],
      lens: preselectedLens ? (LENS_KEY_TO_LABEL[preselectedLens] ?? '') : '',
      message: '',
    };
  });
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [activeOfficeCity, setActiveOfficeCity] = useState<OfficeCity | null>(
    defaultOffice ?? null
  );
  const [formStarted, setFormStarted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [quizResult, setQuizResult] = useState<string | null>(preselectedLens || null);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [quizSummaryNote, setQuizSummaryNote] = useState<string>('');
  const [activeOfficeTab, setActiveOfficeTab] = useState(initialOfficeIdx);
  const [officeStatus, setOfficeStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: false,
    badgeText: '',
    shortStatus: '',
  });
  const [officePhone, setOfficePhone] = useState({
    display: offices[initialOfficeIdx].phone,
    href: `tel:${offices[initialOfficeIdx].phone.replace(/[^\d]/g, '')}`,
  });

  React.useEffect(() => {
    const syncOffice = () => {
      setOfficeStatus(getNjOfficeStatus());
      const officeCtx = getOfficeContext();
      if (defaultOffice && lockUrlLocationParam) {
        const idx = OFFICE_CITY_TO_INDEX[defaultOffice];
        setForm((prev) => ({ ...prev, location: locations[idx] }));
        setActiveOfficeTab(idx);
        setActiveOfficeCity(defaultOffice);
        setOfficePhone({ display: officeCtx.phoneDisplay, href: officeCtx.phoneHref });
        applyStoredGoogleForwardingNumbers();
        return;
      }
      setActiveOfficeCity(officeCtx.city);
      setOfficePhone({ display: officeCtx.phoneDisplay, href: officeCtx.phoneHref });
      if (officeCtx.city === 'Denville') {
        setForm((prev) => ({ ...prev, location: locations[1] }));
        setActiveOfficeTab(1);
      } else if (officeCtx.city === 'Newark') {
        setForm((prev) => ({ ...prev, location: locations[2] }));
        setActiveOfficeTab(2);
      } else if (officeCtx.city === 'Livingston') {
        setForm((prev) => ({ ...prev, location: locations[0] }));
        setActiveOfficeTab(0);
      }
      applyStoredGoogleForwardingNumbers();
    };

    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
    };
  }, [defaultOffice, lockUrlLocationParam]);

  React.useEffect(() => {
    const handleSelectLens = (e: Event) => {
      const parsed = parseSelectLensEventDetail((e as CustomEvent).detail);
      const lensKey = parsed.lensKey;
      const optionValue = lensKey ? (LENS_KEY_TO_LABEL[lensKey] ?? '') : '';

      if (lensKey && optionValue) {
        setForm((prev) => ({ ...prev, lens: optionValue }));
        setQuizResult(lensKey);
        if (parsed.answers !== undefined) {
          setQuizAnswers(parsed.answers);
        } else {
          const stored = readStoredQuizSelection();
          setQuizAnswers(stored.lensKey === lensKey ? stored.answers : []);
        }
        if (parsed.quizNote !== undefined) {
          setQuizSummaryNote(parsed.quizNote);
        } else {
          const stored = readStoredQuizSelection();
          setQuizSummaryNote(stored.lensKey === lensKey ? stored.quizNote : '');
        }
      }
    };

    // Fallback: read from sessionStorage in case event fired before mount
    const stored = readStoredQuizSelection();
    if (stored.lensKey && LENS_KEY_TO_LABEL[stored.lensKey]) {
      if (!preselectedLens || stored.lensKey === preselectedLens) {
        setForm((prev) => ({ ...prev, lens: LENS_KEY_TO_LABEL[stored.lensKey as string] }));
        setQuizResult(stored.lensKey);
        setQuizAnswers(stored.answers);
        setQuizSummaryNote(stored.quizNote);
      }
    }

    window.addEventListener('select-lens', handleSelectLens);
    return () => window.removeEventListener('select-lens', handleSelectLens);
  }, [preselectedLens]);

  const showNewark = defaultOffice === 'Newark' || activeOfficeCity === 'Newark';
  const visibleOfficeTabs = offices
    .map((loc, idx) => ({ ...loc, idx }))
    .filter((loc) => showNewark || loc.city !== 'Newark');

  React.useEffect(() => {
    // Re-apply stored Google Forwarding Numbers when switching office locations
    applyStoredGoogleForwardingNumbers();
  }, [activeOfficeTab]);

  const handleRadioKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % contactMethods.length;
      const nextMethod = contactMethods[nextIndex].value;
      setForm((prev) => ({ ...prev, preferredContact: nextMethod }));
      if (nextMethod === 'email') setShowOptionalDetails(true);
      setTimeout(() => {
        const nextBtn = document.getElementById(`radio-contact-${nextMethod}`);
        nextBtn?.focus();
      }, 0);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + contactMethods.length) % contactMethods.length;
      const prevMethod = contactMethods[prevIndex].value;
      setForm((prev) => ({ ...prev, preferredContact: prevMethod }));
      if (prevMethod === 'email') setShowOptionalDetails(true);
      setTimeout(() => {
        const prevBtn = document.getElementById(`radio-contact-${prevMethod}`);
        prevBtn?.focus();
      }, 0);
    }
  };

  const fireFormStartOnce = (fieldName: string) => {
    if (formStarted) return;
    setFormStarted(true);
    trackEvent({
      action: 'form_start',
      category: 'Conversion',
      label: `Bottom Booking Section (${fieldName})`,
    });
  };

  const splitBookingName = (raw: string): { firstName: string; lastName: string } => {
    const cleaned = raw.trim().replace(/\s+/g, ' ');
    if (!cleaned) return { firstName: '', lastName: '' };
    const idx = cleaned.indexOf(' ');
    if (idx === -1) return { firstName: cleaned, lastName: '' };
    return { firstName: cleaned.slice(0, idx), lastName: cleaned.slice(idx + 1) };
  };

  const validateAllRequiredFields = (): Record<string, string> => {
    const { firstName, lastName } = splitBookingName(fullName);
    const bookingSnapshot = { ...form, firstName, lastName };
    const allErrors = validateConsultationBooking(bookingSnapshot, {
      requireEmail: form.preferredContact === 'email',
      requireLastName: false,
    });
    const newErrors: Record<string, string> = { ...allErrors };
    if (allErrors.firstName || allErrors.lastName) {
      newErrors.fullName = 'Please enter your full name.';
      delete newErrors.firstName;
      delete newErrors.lastName;
    }
    return newErrors;
  };

  const formatPhoneInput = (val: string): string => {
    if (val.startsWith('+')) {
      return val.replace(/[^\d+\s()-]/g, '').slice(0, 25);
    }
    const digits = val.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  const handleFullNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    fireFormStartOnce('fullName');
    setFullName(val);
    const { firstName, lastName } = splitBookingName(val);
    setForm((prev) => ({ ...prev, firstName, lastName }));
    if (errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: '' }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    fireFormStartOnce(name);
    const finalValue = name === 'phone' ? formatPhoneInput(value) : value;
    if (name === 'lens') {
      const matchedEntry = Object.entries(LENS_KEY_TO_LABEL).find(([, label]) => label === value);
      if (!matchedEntry || matchedEntry[0] !== quizResult) {
        setQuizSummaryNote('');
        setQuizAnswers([]);
        setQuizResult(matchedEntry ? matchedEntry[0] : null);
      }
    }
    setForm((prev) => ({ ...prev, [name]: finalValue }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const newErrors = validateAllRequiredFields();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      if (newErrors.email || newErrors.message) {
        setShowOptionalDetails(true);
      }
      const firstErrorField = ['fullName', 'phone', 'location', 'email', 'message'].find(
        (key) => newErrors[key]
      );
      if (firstErrorField) {
        requestAnimationFrame(() => {
          const targetId = firstErrorField === 'location' ? 'radio-loc-0' : firstErrorField;
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: getPreferredScrollBehavior(), block: 'center' });
            (el as HTMLElement).focus?.({ preventScroll: true });
          }
        });
      }
      return;
    }

    setLoading(true);
    setErrorMessage(null);

    const parsedName = splitBookingName(fullName);
    const trimmedForm = {
      ...form,
      firstName: parsedName.firstName,
      lastName: parsedName.lastName,
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    const tracking = getTrackingParams();
    const noteBody = trimmedForm.message;
    const finalMessage = quizSummaryNote
      ? noteBody && !noteBody.includes(quizSummaryNote)
        ? `${quizSummaryNote}\n\nPatient Notes: ${noteBody}`
        : noteBody || quizSummaryNote
      : noteBody;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const formData = new URLSearchParams();
      formData.append('form-name', 'consultation');
      formData.append('bot-field', '');
      formData.append('name', `${trimmedForm.firstName} ${trimmedForm.lastName}`.trim());
      formData.append('firstName', trimmedForm.firstName);
      formData.append('lastName', trimmedForm.lastName);
      formData.append('email', trimmedForm.email);
      formData.append('phone', trimmedForm.phone);
      formData.append('preferredContact', trimmedForm.preferredContact || 'phone');
      formData.append('location', trimmedForm.location);
      formData.append('lens', trimmedForm.lens || 'Not specified');
      if (quizResult) formData.append('quizResult', String(quizResult));
      if (finalMessage) formData.append('message', finalMessage);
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
        firstName: trimmedForm.firstName,
        lastName: trimmedForm.lastName,
        email: trimmedForm.email,
        phone: trimmedForm.phone,
        preferredContact: trimmedForm.preferredContact || 'phone',
        location: trimmedForm.location,
        lens: trimmedForm.lens || 'Not specified',
        quizResult: quizResult ? String(quizResult) : undefined,
        message: finalMessage || undefined,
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
        trackConsultationBooking(
          trimmedForm.location,
          trimmedForm.lens || 'No lens selected',
          quizResult,
          {
            email: trimmedForm.email,
            phone: trimmedForm.phone,
            firstName: trimmedForm.firstName,
            lastName: trimmedForm.lastName,
          }
        );
        setSubmitted(true);
        requestAnimationFrame(() => {
          const sectionEl = document.getElementById(sectionId);
          const header =
            document.querySelector<HTMLElement>('[data-header-bar]') ||
            document.querySelector<HTMLElement>('header');
          const headerHeight = header ? header.getBoundingClientRect().height : 80;
          if (sectionEl && sectionEl.getBoundingClientRect().top < headerHeight + 8) {
            smoothScrollToElement(sectionId);
          }
        });
      } else {
        setErrorMessage(
          `We encountered an issue submitting your request. Please review your entries or call us directly at ${officePhone.display}.`
        );
      }
    } catch (error: unknown) {
      clearTimeout(timeoutId);
      const isAbort = (error as Error)?.name === 'AbortError';
      setErrorMessage(
        isAbort
          ? `The request timed out. Please check your connection or call us directly at ${officePhone.display}.`
          : `A network connection issue occurred. Please check your connection or call us directly at ${officePhone.display}.`
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full px-4 py-3.5 ${styles.premiumInput} rounded-2xl text-base focus:outline-none min-h-[52px] touch-manipulation`;
  const labelClass =
    'block text-xs font-bold text-white mb-2 uppercase tracking-[0.08em] sm:tracking-[0.14em]';

  return (
    <section
      id={sectionId}
      className="py-12 sm:py-16 lg:py-20 relative overflow-x-clip bg-section-booking border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Top gold hairline */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-x-8 sm:gap-x-12 lg:gap-x-20 gap-y-6 lg:gap-y-0 items-start">
          {/* Header & Single Responsive H2 (Top on Mobile, Left Top on Desktop) */}
          <div className="order-1 lg:col-start-1 lg:row-start-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-2 lg:mb-3">
              {`1-on-1 Surgeon Evaluation`}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-4xl xl:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-4 lg:mb-6">
              {bookingHeadline === 'Reclaim Clear Vision' || !bookingHeadline ? (
                <span className="sm:whitespace-nowrap">
                  <span>Reclaim</span>{' '}
                  <span className="font-semibold text-gradient-primary">Clear Vision</span>
                </span>
              ) : bookingHeadline === 'Schedule Your Comprehensive Cataract Evaluation' ? (
                <>
                  Schedule Your{' '}
                  <span className="font-semibold text-gradient-primary block sm:inline">
                    Comprehensive Cataract Evaluation
                  </span>
                </>
              ) : bookingHeadline.includes('Clareon® Vivity®') ? (
                <>
                  Schedule Your{' '}
                  <span className="font-semibold text-gradient-primary block sm:inline">
                    Clareon<sup>®</sup> Vivity<sup>®</sup>
                  </span>{' '}
                  Consultation
                </>
              ) : bookingHeadline.includes('PanOptix® Pro') ? (
                <>
                  Schedule Your{' '}
                  <span className="font-semibold text-gradient-primary block sm:inline">
                    Clareon<sup>®</sup> PanOptix<sup>®</sup> Pro
                  </span>{' '}
                  Consultation
                </>
              ) : bookingHeadline.includes('PureSee™') ? (
                <>
                  Schedule Your{' '}
                  <span className="font-semibold text-gradient-primary block sm:inline">
                    TECNIS PureSee™
                  </span>{' '}
                  Consultation
                </>
              ) : (
                <span className="font-semibold text-gradient-primary lg:drop-shadow-[0_2px_10px_rgba(197,160,89,0.28)]">
                  {bookingHeadline}
                </span>
              )}
            </h2>

            {/* Unified Reassurance & Urgency Card */}
            <div className="lg:mb-6 p-3.5 lg:p-4 rounded-2xl bg-gradient-to-r from-primary/[0.22] via-[#161824] to-[#11131c] border border-primary/70 lg:border-2 lg:border-primary/85 lg:shadow-[0_4px_24px_rgba(0,0,0,0.7),0_0_28px_rgba(197,160,89,0.25),inset_0_1px_2px_rgba(255,255,255,0.2)] relative overflow-hidden">
              <div className="flex items-start gap-2.5 lg:gap-3 relative z-10">
                <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full bg-primary shrink-0 mt-1.5 lg:mt-1 lg:shadow-[0_0_10px_rgba(197,160,89,1)]" />
                <p className="text-[14.5px] sm:text-[15px] text-foreground font-medium leading-relaxed">
                  {bookingUrgencyTitle && bookingUrgencyText ? (
                    <>
                      <strong className="text-primary font-semibold mr-1">
                        {bookingUrgencyTitle}:
                      </strong>
                      <span>{renderFootnoteText(bookingUrgencyText)}</span>
                    </>
                  ) : (
                    <>
                      <strong className="text-primary font-semibold">
                        Cataracts never clear on their own:
                      </strong>{' '}
                      Delaying surgery hardens the lens and prolongs recovery. Meet 1-on-1 with your
                      surgeon to discuss personalized options.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Left: CTA copy (Third on Mobile so Form is Immediate, Below Header on Desktop) */}
          <div className="order-3 lg:col-start-1 lg:row-start-2">
            <p className="text-base sm:text-lg text-white font-medium leading-relaxed mb-6">
              {showNewark
                ? 'Call Livingston, Denville, or Newark directly,'
                : 'Call Livingston or Denville directly,'}{' '}
              or request a callback in 30 seconds and let our surgical coordinator verify your
              Medicare or insurance benefits in advance.
            </p>

            {/* What happens next */}
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-muted-foreground mb-3.5">
                {`What Happens When You Submit`}
              </p>
              <div className="grid grid-cols-1 gap-3">
                {whatHappensNext.map((item) => (
                  <div key={item.step} className="flex items-start gap-3 group">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-xs font-bold text-primary">
                      {item.step}
                    </div>
                    <div className="pt-0.5">
                      <p className="text-[14.5px] sm:text-[15px] font-semibold text-foreground leading-tight mb-0.5">
                        {item.title}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HSA / Financing badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                { icon: 'CreditCardIcon', label: 'HSA / FSA Eligible' },
                { icon: 'ClipboardDocumentListIcon', label: 'CareCredit Accepted' },
                { icon: 'LockClosedIcon', label: 'HIPAA Protected' },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground bg-white/[0.04] border border-border px-3 py-1 rounded-full"
                >
                  <Icon
                    name={b.icon as 'CreditCardIcon'}
                    size={12}
                    className="text-primary shrink-0"
                  />{' '}
                  {b.label}
                </span>
              ))}
            </div>

            {/* Surgeon Direct Care Guarantee */}
            <div className="mb-6 p-4 rounded-2xl bg-[#11131a] border border-primary/30 shadow-[0_4px_25px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0 text-primary shadow-[0_0_15px_rgba(197,160,89,0.25)]">
                  <Icon name="ShieldCheckIcon" size={20} />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-foreground text-xs sm:text-sm">
                      Surgeon Direct Care Pledge
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 font-bold uppercase tracking-wider">
                      Dr. Marano &amp; Dr. Raouf
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    Dr. Matthew Marano Jr. or Dr. Sherief Raouf personally conducts every
                    evaluation, never delegated. If an advanced lens won&apos;t clearly outperform a
                    Medicare-covered monofocal in your eyes, they will tell you not to spend a
                    dollar extra.
                  </p>
                </div>
              </div>
            </div>

            {/* Office Locations Segmented Card */}
            <div
              id="locations"
              className="border-t border-border pt-6 scroll-mt-24 sm:scroll-mt-28"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-primary flex items-center gap-2">
                  <Icon name="PhoneIcon" size={14} className="text-primary" />
                  Prefer to Call? Select Your Office:
                </p>
              </div>

              {/* Bold Location tabs */}
              <div
                role="tablist"
                aria-label="Office locations"
                className={`grid ${visibleOfficeTabs.length === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-1 sm:gap-2 p-1.5 bg-black/60 border border-primary/25 rounded-2xl mb-3.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)]`}
              >
                {visibleOfficeTabs.map((loc, vIdx) => {
                  const isActive = activeOfficeTab === loc.idx;
                  return (
                    <button
                      key={loc.city}
                      id={`office-tab-${loc.idx}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      tabIndex={isActive ? 0 : -1}
                      aria-controls="active-office-panel"
                      onKeyDown={(e) =>
                        handleHorizontalTabKeyDown(
                          e,
                          vIdx,
                          visibleOfficeTabs.length,
                          (nextVIdx) => {
                            const nextTab = visibleOfficeTabs[nextVIdx];
                            const nextIdx = nextTab.idx;
                            setActiveOfficeTab(nextIdx);
                            setForm((prev) => ({ ...prev, location: locations[nextIdx] }));
                            if (!lockUrlLocationParam) {
                              setUrlLocationParam(nextTab.city);
                              const ctx = getOfficeContext();
                              setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
                            } else {
                              setOfficePhone({
                                display: nextTab.phone,
                                href: `tel:${nextTab.phone.replace(/[^\d]/g, '')}`,
                              });
                            }
                            applyStoredGoogleForwardingNumbers();
                          },
                          (i) => `office-tab-${visibleOfficeTabs[i]?.idx ?? i}`
                        )
                      }
                      onClick={() => {
                        setActiveOfficeTab(loc.idx);
                        setForm((prev) => ({ ...prev, location: locations[loc.idx] }));
                        if (!lockUrlLocationParam) {
                          setUrlLocationParam(loc.city);
                          const ctx = getOfficeContext();
                          setOfficePhone({ display: ctx.phoneDisplay, href: ctx.phoneHref });
                        } else {
                          setOfficePhone({
                            display: loc.phone,
                            href: `tel:${loc.phone.replace(/[^\d]/g, '')}`,
                          });
                        }
                        applyStoredGoogleForwardingNumbers();
                      }}
                      className={`relative flex items-center justify-center gap-1 sm:gap-2 py-2.5 sm:py-3 px-1.5 sm:px-3 text-xs sm:text-sm md:text-base text-center !rounded-xl transition-[transform,border-color,background-color,color] duration-200 min-h-[44px] sm:min-h-[48px] touch-manipulation select-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                        isActive
                          ? 'btn-premium-primary !rounded-xl text-black font-extrabold scale-[1.02] z-10'
                          : 'btn-neumorphic-secondary !rounded-xl font-bold hover:scale-[1.01]'
                      }`}
                    >
                      <Icon
                        name="MapPinIcon"
                        size={13}
                        className={
                          isActive
                            ? 'text-black shrink-0 sm:w-[15px] sm:h-[15px]'
                            : 'text-primary shrink-0 sm:w-[15px] sm:h-[15px]'
                        }
                      />
                      <span className="truncate text-center">{loc.city}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Office Detail Card */}
              <div
                id="active-office-panel"
                role="tabpanel"
                aria-labelledby={`office-tab-${activeOfficeTab}`}
                className="p-4 rounded-2xl bg-white/[0.03] border border-primary/30 space-y-3 shadow-[0_8px_30px_rgba(0,0,0,0.4)] relative overflow-hidden"
              >
                <div className="specular-top-light" aria-hidden="true" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-foreground text-sm sm:text-base flex items-center gap-1.5">
                        <Icon name="MapPinIcon" size={15} className="text-primary shrink-0" />
                        {offices[activeOfficeTab].city} Office
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 font-semibold">
                        {offices[activeOfficeTab].badge}
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 mt-1">
                      {offices[activeOfficeTab].address}
                    </p>
                  </div>
                  <a
                    key={
                      lockUrlLocationParam
                        ? offices[activeOfficeTab].city
                        : `${offices[activeOfficeTab].city}-${officePhone.href}`
                    }
                    href={
                      lockUrlLocationParam
                        ? `tel:${offices[activeOfficeTab].phone.replace(/[^\d]/g, '')}`
                        : officePhone.href
                    }
                    suppressHydrationWarning
                    onClick={(e) =>
                      trackPhoneClick(
                        `Booking Office Card: ${offices[activeOfficeTab].city}`,
                        extractDialedPhone(
                          e.currentTarget,
                          lockUrlLocationParam
                            ? offices[activeOfficeTab].phone
                            : officePhone.display
                        )
                      )
                    }
                    className="btn-premium-primary inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-black font-extrabold text-xs sm:text-sm transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 active:scale-95 touch-manipulation min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                  >
                    <Icon name="PhoneIcon" size={13} className="text-black shrink-0" />
                    <span>
                      Call{' '}
                      <span suppressHydrationWarning>
                        {lockUrlLocationParam
                          ? offices[activeOfficeTab].phone
                          : officePhone.display}
                      </span>
                    </span>
                  </a>
                </div>
                <a
                  href={offices[activeOfficeTab].mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] py-2.5 text-xs text-primary/90 hover:text-primary transition-colors flex items-center justify-between group border-t border-white/[0.08] touch-manipulation rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span className="leading-snug text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                    View on Google Maps
                  </span>
                  <span className="text-xs font-bold text-primary group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    Get Directions &rarr;
                  </span>
                </a>
              </div>

              {/* Surgical Center Facility Note */}
              <div className="mt-3 p-3.5 rounded-2xl bg-primary/[0.04] border border-primary/25 flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 mt-0.5">
                  <Icon name="BuildingOfficeIcon" size={16} className="text-primary" />
                </div>
                <div className="text-xs space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-foreground">Surgical Center:</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 font-semibold uppercase tracking-wider">
                      Cedar Knolls, NJ
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Surgeries are performed at the accredited{' '}
                    <strong className="text-foreground">Ridgedale Surgery Center</strong>.
                    Consultations, advanced 3D corneal biometry, and follow-up care take place at
                    your selected local office above.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 2-Step Form (Second on Mobile right below H2, Right Spanning Desktop) */}
          <div
            className={`order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-28 relative overflow-hidden glass-card border border-border rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 ${styles.formCard}`}
          >
            <div className="specular-top-light" aria-hidden="true" />
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center justify-center text-center py-12 sm:py-16"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(197,160,89,0.25)]">
                  <Icon name="CheckCircleIcon" size={36} className="text-primary" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-3">
                  {`You're All Set!`}
                </h3>
                <p className="text-muted-foreground leading-relaxed max-w-sm">
                  Request received. Our New Jersey surgical coordinator will reach out{' '}
                  {officeStatus.isSameDayCallback
                    ? 'the same business day'
                    : 'first thing next business morning'}{' '}
                  to confirm your preferred office, verify your Medicare or insurance benefits, and
                  answer any initial questions.
                </p>
                <p className="text-sm text-primary/90 mt-3 font-medium italic max-w-sm">
                  {`Most patients say their only regret is not doing this sooner.`}
                </p>
                <a
                  key={`confirm-${officePhone.href}`}
                  href={officePhone.href}
                  suppressHydrationWarning
                  onClick={(e) =>
                    trackPhoneClick(
                      'Booking Confirmation Screen',
                      extractDialedPhone(e.currentTarget, officePhone.display)
                    )
                  }
                  className="inline-flex items-center justify-center min-h-[44px] px-3 text-sm text-primary mt-6 font-semibold hover:underline touch-manipulation rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  Need immediate assistance? Call{' '}
                  <span suppressHydrationWarning className="ml-1">
                    {officePhone.display}
                  </span>
                </a>
              </div>
            ) : (
              <>
                {/* Step progress */}
                <div className="mb-6 sm:mb-8">
                  {errorMessage && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-red-200 leading-relaxed"
                    >
                      <div className="flex gap-3 items-start">
                        <Icon
                          name="ExclamationCircleIcon"
                          size={18}
                          className="text-red-400 shrink-0 mt-0.5"
                        />
                        <div>
                          <strong className="font-semibold block text-red-300 mb-0.5">
                            Submission Notice
                          </strong>
                          {errorMessage}
                        </div>
                      </div>
                      <a
                        key={`err-${officePhone.href}`}
                        href={officePhone.href}
                        suppressHydrationWarning
                        onClick={(e) =>
                          trackPhoneClick(
                            'Booking Error Banner',
                            extractDialedPhone(e.currentTarget, officePhone.display)
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-xs font-bold text-red-200 border border-red-500/30 shrink-0 whitespace-nowrap transition-colors touch-manipulation min-h-[44px] focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:outline-none"
                      >
                        <Icon name="PhoneIcon" size={13} />
                        <span>Call Us Directly</span>
                      </a>
                    </div>
                  )}
                  <div className="mb-3">
                    <h3
                      className={`font-display text-xl sm:text-2xl font-medium text-foreground ${styles.formHeader}`}
                    >
                      Reserve Your 1-on-1 Surgeon Evaluation
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                    <p className="text-xs text-muted-foreground">
                      Takes 30 seconds · No email or medical history required.
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-primary font-bold tracking-wide uppercase">
                      <Icon name="LockClosedIcon" size={14} className="shrink-0" />
                      HIPAA Protected · Zero Obligation
                    </div>
                  </div>
                </div>

                {/* Dynamic Biometric Consultation Profile Card */}
                {form.lens ? (
                  <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-primary/15 via-primary/10 to-primary/5 border border-primary/35 shadow-[0_4px_20px_rgba(197,160,89,0.15)] relative overflow-hidden">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5 text-primary shadow-[0_0_12px_rgba(197,160,89,0.3)]">
                          <Icon name="SparklesIcon" size={20} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-xs font-extrabold uppercase tracking-widest text-primary bg-primary/20 px-2.5 py-0.5 rounded-full border border-primary/30">
                              Personalized Lens Focus
                            </span>
                            <span className="text-xs text-muted-foreground">
                              Pre-Configured for Your Visit
                            </span>
                          </div>
                          <h4 className="text-base sm:text-lg font-bold text-foreground break-words">
                            {form.lens}
                          </h4>
                          {quizAnswers.length > 0 && (
                            <p className="text-xs font-medium text-[#F5E4C3] mt-1">
                              Matched priorities: {quizAnswers.join(' · ')}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Your surgeon will evaluate your 3D corneal scan specifically for this
                            lens option.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setShowOptionalDetails(true);
                          setTimeout(() => {
                            const lensEl = document.getElementById('lens');
                            if (lensEl) {
                              lensEl.scrollIntoView({
                                behavior: getPreferredScrollBehavior(),
                                block: 'center',
                              });
                              lensEl.focus({ preventScroll: true });
                            }
                          }, 60);
                        }}
                        className="inline-flex items-center justify-center min-h-[44px] px-3 rounded-lg text-xs text-primary hover:text-white hover:bg-white/[0.06] font-semibold underline underline-offset-4 shrink-0 touch-manipulation transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        Change
                      </button>
                    </div>
                  </div>
                ) : null}

                <form
                  name="consultation"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5"
                  noValidate
                >
                  <input type="hidden" name="form-name" value="consultation" />
                  <input type="hidden" name="quizResult" value={quizResult || ''} />
                  {!showOptionalDetails && (
                    <>
                      <input type="hidden" name="lens" value={form.lens || 'Not specified'} />
                      {quizSummaryNote && (
                        <input
                          type="hidden"
                          name="message"
                          value={
                            form.message.trim()
                              ? `${quizSummaryNote}\n\nPatient Notes: ${form.message.trim()}`
                              : quizSummaryNote
                          }
                        />
                      )}
                    </>
                  )}
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Don&apos;t fill this out if you&apos;re human:{' '}
                      <input name="bot-field" tabIndex={-1} />
                    </label>
                  </p>

                  {/* Full Name (Single Low-Friction Input) */}
                  <div>
                    <label htmlFor="fullName" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      autoCapitalize="words"
                      enterKeyHint="next"
                      value={fullName}
                      onFocus={() => fireFormStartOnce('fullName')}
                      onChange={handleFullNameChange}
                      onBlur={(e) => setFullName(e.target.value.trim())}
                      placeholder="Jane Smith"
                      maxLength={100}
                      required
                      aria-invalid={errors.fullName ? 'true' : 'false'}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={inputClass}
                    />
                    {errors.fullName && (
                      <p
                        id="fullName-error"
                        role="alert"
                        className="text-red-400 text-xs mt-1.5 font-medium"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone + Preferred Contact Method */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-7">
                      <label htmlFor="phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={(e) =>
                          setForm((prev) => ({ ...prev, phone: e.target.value.trim() }))
                        }
                        placeholder="(973) 555-0123"
                        maxLength={25}
                        required
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p
                          id="phone-error"
                          role="alert"
                          className="text-red-400 text-xs mt-1.5 font-medium"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-5">
                      <span id="contact-method-label" className={labelClass}>
                        Best Way to Reach You
                      </span>
                      <div
                        role="radiogroup"
                        aria-labelledby="contact-method-label"
                        className="grid grid-cols-3 gap-2"
                      >
                        {contactMethods.map((method, idx) => {
                          const isChecked = form.preferredContact === method.value;
                          return (
                            <button
                              id={`radio-contact-${method.value}`}
                              key={method.value}
                              type="button"
                              role="radio"
                              aria-checked={isChecked}
                              tabIndex={isChecked ? 0 : -1}
                              onKeyDown={(e) => handleRadioKeyDown(e, idx)}
                              onClick={() => {
                                setForm((prev) => ({ ...prev, preferredContact: method.value }));
                                if (method.value === 'email') {
                                  setShowOptionalDetails(true);
                                }
                              }}
                              className={`px-2 py-3 min-h-[52px] rounded-2xl border text-xs sm:text-sm font-bold transition-[border-color,background-color,color] duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                                isChecked
                                  ? 'bg-gradient-to-b from-primary/25 via-primary/15 to-primary/5 border-primary text-white shadow-[0_0_16px_rgba(197,160,89,0.25)] ring-1 ring-primary/50'
                                  : 'bg-slate-900/80 hover:bg-slate-800/90 border-white/20 hover:border-primary/60 text-slate-100 hover:text-white'
                              }`}
                            >
                              {method.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Collapsible Optional Details (keeps form super fast while preserving full fields) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowOptionalDetails((prev) => !prev)}
                      aria-expanded={showOptionalDetails}
                      aria-controls="optional-booking-details"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-accent transition-colors py-2 min-h-[44px] touch-manipulation rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon
                        name={showOptionalDetails ? 'ChevronUpIcon' : 'PlusCircleIcon'}
                        size={15}
                        className="shrink-0"
                      />
                      <span>
                        {showOptionalDetails
                          ? 'Hide optional email, lens & notes'
                          : 'Add email, lens preference, or questions (optional)'}
                      </span>
                    </button>

                    {showOptionalDetails && (
                      <div
                        id="optional-booking-details"
                        className="mt-3 space-y-4 pt-3 border-t border-white/[0.08]"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                          <div className="min-w-0">
                            <label
                              htmlFor="email"
                              className={`${labelClass} flex items-baseline justify-between gap-2`}
                            >
                              <span className="truncate">
                                Email Address{form.preferredContact === 'email' ? ' *' : ''}
                              </span>
                              {form.preferredContact !== 'email' && (
                                <span className="text-xs text-muted-foreground normal-case font-normal tracking-normal shrink-0">
                                  Optional
                                </span>
                              )}
                            </label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              inputMode="email"
                              autoCapitalize="none"
                              autoComplete="email"
                              value={form.email}
                              onChange={handleChange}
                              onBlur={(e) =>
                                setForm((prev) => ({ ...prev, email: e.target.value.trim() }))
                              }
                              placeholder="jane.smith@example.com"
                              maxLength={100}
                              aria-invalid={errors.email ? 'true' : 'false'}
                              aria-describedby={errors.email ? 'email-error' : undefined}
                              className={`${inputClass} h-[52px]`}
                            />
                            {errors.email && (
                              <p
                                id="email-error"
                                role="alert"
                                className="text-red-400 text-xs mt-1.5 font-medium"
                              >
                                {errors.email}
                              </p>
                            )}
                          </div>
                          <div className="min-w-0">
                            <label
                              htmlFor="lens"
                              className={`${labelClass} flex items-baseline justify-between gap-2`}
                            >
                              <span className="truncate">Lens Preference</span>
                              <span className="text-xs text-muted-foreground normal-case font-normal tracking-normal shrink-0">
                                Optional
                              </span>
                            </label>
                            <select
                              id="lens"
                              name="lens"
                              value={form.lens}
                              onChange={handleChange}
                              className={`${inputClass} h-[52px] truncate cursor-pointer ${
                                form.lens ? '!text-white' : '!text-slate-200/80'
                              }`}
                            >
                              <option value="">Select a lens</option>
                              {lensOptions.map((l) => (
                                <option key={l} value={l}>
                                  {l}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="message" className={labelClass}>
                            Questions or Notes{' '}
                            <span className="text-muted-foreground normal-case font-normal">
                              (optional)
                            </span>
                          </label>
                          <textarea
                            id="message"
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            onBlur={(e) =>
                              setForm((prev) => ({ ...prev, message: e.target.value.trim() }))
                            }
                            placeholder="Any specific concerns, current glasses prescription, or questions for Dr. Marano or Dr. Raouf..."
                            rows={2}
                            maxLength={1000}
                            aria-invalid={errors.message ? 'true' : 'false'}
                            aria-describedby={errors.message ? 'message-error' : undefined}
                            className={`${inputClass} resize-none`}
                          />
                          {errors.message && (
                            <p
                              id="message-error"
                              role="alert"
                              className="text-red-400 text-xs mt-1.5 font-medium"
                            >
                              {errors.message}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Office Location */}
                  {(() => {
                    const visibleLocationOptions = [
                      { label: 'Livingston', sub: 'Essex County', value: locations[0], idx: 0 },
                      { label: 'Denville', sub: 'Morris County', value: locations[1], idx: 1 },
                      { label: 'Newark', sub: 'Essex County', value: locations[2], idx: 2 },
                    ].filter((loc) => showNewark || loc.label !== 'Newark');
                    return (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span
                            id="location-group-label"
                            className="text-xs sm:text-[13px] font-bold text-white uppercase tracking-[0.1em]"
                          >
                            Preferred Office Location *
                          </span>
                          <span className="text-xs text-muted-foreground/80 font-medium">
                            Select 1 of {visibleLocationOptions.length} offices
                          </span>
                        </div>
                        <div
                          role="radiogroup"
                          aria-labelledby="location-group-label"
                          aria-invalid={errors.location ? 'true' : 'false'}
                          aria-describedby={errors.location ? 'location-error' : undefined}
                          className={`grid grid-cols-1 gap-2.5 sm:gap-3 ${
                            visibleLocationOptions.length === 2
                              ? 'sm:grid-cols-2'
                              : 'sm:grid-cols-3'
                          }`}
                        >
                          {visibleLocationOptions.map((loc, vIdx) => {
                            const isSelected = form.location === loc.value;
                            const matchedOffice = offices[loc.idx];
                            return (
                              <button
                                id={`radio-loc-${loc.idx}`}
                                key={loc.value}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                tabIndex={isSelected ? 0 : -1}
                                onKeyDown={(e) => {
                                  if (
                                    e.key === 'ArrowRight' ||
                                    e.key === 'ArrowDown' ||
                                    e.key === 'ArrowLeft' ||
                                    e.key === 'ArrowUp'
                                  ) {
                                    e.preventDefault();
                                    const step =
                                      e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
                                    const nextOpt =
                                      visibleLocationOptions[
                                        (vIdx + step + visibleLocationOptions.length) %
                                          visibleLocationOptions.length
                                      ];
                                    const nextIdx = nextOpt.idx;
                                    const nextVal = locations[nextIdx];
                                    const nextOffice = offices[nextIdx];
                                    setForm((prev) => ({ ...prev, location: nextVal }));
                                    setActiveOfficeTab(nextIdx);
                                    if (!lockUrlLocationParam) {
                                      setUrlLocationParam(nextVal);
                                      const ctx = getOfficeContext();
                                      setOfficePhone({
                                        display: ctx.phoneDisplay,
                                        href: ctx.phoneHref,
                                      });
                                    } else if (nextOffice) {
                                      setOfficePhone({
                                        display: nextOffice.phone,
                                        href: `tel:${nextOffice.phone.replace(/[^\d]/g, '')}`,
                                      });
                                    }
                                    applyStoredGoogleForwardingNumbers();
                                    if (errors.location) {
                                      setErrors((prev) => ({ ...prev, location: '' }));
                                    }
                                    requestAnimationFrame(() =>
                                      document.getElementById(`radio-loc-${nextIdx}`)?.focus()
                                    );
                                  }
                                }}
                                onClick={() => {
                                  setForm((prev) => ({ ...prev, location: loc.value }));
                                  setActiveOfficeTab(loc.idx);
                                  if (!lockUrlLocationParam) {
                                    setUrlLocationParam(loc.label);
                                    const ctx = getOfficeContext();
                                    setOfficePhone({
                                      display: ctx.phoneDisplay,
                                      href: ctx.phoneHref,
                                    });
                                  } else if (matchedOffice) {
                                    setOfficePhone({
                                      display: matchedOffice.phone,
                                      href: `tel:${matchedOffice.phone.replace(/[^\d]/g, '')}`,
                                    });
                                  }
                                  applyStoredGoogleForwardingNumbers();
                                  if (errors.location) {
                                    setErrors((prev) => ({ ...prev, location: '' }));
                                  }
                                }}
                                className={`p-3.5 rounded-2xl border text-left transition-[transform,border-color,background-color] duration-200 touch-manipulation min-h-[64px] flex flex-col justify-between relative group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                                  isSelected
                                    ? 'bg-gradient-to-b from-primary/25 via-primary/15 to-primary/5 border-primary text-white shadow-[0_0_20px_rgba(197,160,89,0.3),0_4px_12px_rgba(0,0,0,0.4)] ring-1 ring-primary/50 translate-y-[-1px]'
                                    : errors.location
                                      ? 'bg-slate-900/90 border-red-500/60 text-slate-200 hover:border-red-400'
                                      : 'bg-slate-900/80 hover:bg-slate-800/90 border-white/20 hover:border-primary/60 text-slate-100 hover:text-white shadow-[0_2px_8px_rgba(0,0,0,0.35)]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 w-full">
                                  <div className="flex items-center gap-1.5 min-w-0">
                                    <Icon
                                      name="MapPinIcon"
                                      size={15}
                                      className={`shrink-0 transition-colors ${
                                        isSelected
                                          ? 'text-primary'
                                          : 'text-primary/70 group-hover:text-primary'
                                      }`}
                                    />
                                    <span className="text-sm font-bold leading-tight truncate text-white">
                                      {loc.label}
                                    </span>
                                  </div>
                                  <span
                                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-[transform,opacity,color,background-color,border-color,box-shadow] ${
                                      isSelected
                                        ? 'border-primary bg-primary shadow-[0_0_8px_rgba(197,160,89,0.8)]'
                                        : 'border-white/30 bg-black/20 group-hover:border-primary/50'
                                    }`}
                                    aria-hidden="true"
                                  >
                                    {isSelected && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-black" />
                                    )}
                                  </span>
                                </div>
                                <span
                                  className={`block text-xs mt-1.5 font-medium transition-colors ${
                                    isSelected
                                      ? 'text-primary/95 font-semibold'
                                      : 'text-white/65 group-hover:text-white/85'
                                  }`}
                                >
                                  {loc.sub}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.location && (
                          <p
                            id="location-error"
                            role="alert"
                            className="text-red-400 text-xs mt-1.5 font-medium"
                          >
                            {errors.location}
                          </p>
                        )}
                      </div>
                    );
                  })()}

                  {officeStatus.badgeText && (
                    <div className="flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-semibold text-slate-200">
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

                  <button
                    type="submit"
                    disabled={loading}
                    aria-busy={loading}
                    className="btn-premium-primary w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-primary text-[#000000] rounded-full text-base font-extrabold transition-[transform,background-color] duration-200 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed min-h-[56px] touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2.5 text-sm font-bold">
                        <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Sending Request...
                      </span>
                    ) : (
                      <>
                        <span>Book My 1-on-1 MD Consult</span>
                        <Icon
                          name="ArrowRightIcon"
                          size={18}
                          className="shrink-0 transition-transform group-hover:translate-x-1"
                        />
                      </>
                    )}
                  </button>

                  {/* Instant Direct Call Alternative Inside Form Card */}
                  <div className="pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
                    <span className="text-muted-foreground font-medium">
                      Prefer to schedule by phone right now?
                    </span>
                    <a
                      key={`form-direct-${officePhone.href}`}
                      href={officePhone.href}
                      suppressHydrationWarning
                      onClick={(e) =>
                        trackPhoneClick(
                          'Booking Form Direct Call',
                          extractDialedPhone(e.currentTarget, officePhone.display)
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-primary/40 bg-primary/10 hover:bg-primary/20 text-primary font-bold transition-colors min-h-[44px] whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon name="PhoneIcon" size={14} className="shrink-0" />
                      <span>
                        Call <span suppressHydrationWarning>{officePhone.display}</span>
                      </span>
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 py-2 px-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold text-center leading-snug">
                    <Icon name="LockClosedIcon" size={14} className="shrink-0 text-emerald-400" />
                    <span>Zero Sales Pressure · HIPAA Protected</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href="https://www.maranoeyecare.com/your-privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2 text-emerald-300 hover:text-white transition-colors rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      Privacy Policy
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>

        <CataractReviewStrip
          variant="booking"
          initialReviews={initialReviews}
          className="mt-10 pt-8 border-t border-white/[0.08]"
        />
      </div>
    </section>
  );
}
