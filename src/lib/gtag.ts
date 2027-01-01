// Google Tag Manager & Google Analytics (GA4) helper functions
// Optimized for Google Analytics 4 standard events, Consent Mode v2, and Next.js App Router

import { buildCleanUrl, getTrackingParams } from '@/lib/tracking-params';
import { readStoredQuizSelection } from '@/lib/lens-quiz-data';

// Locked to the dedicated Premium IOL GA4 stream (isolated from LASIK & Dry Eye properties)
export const GA_MEASUREMENT_ID = 'G-CTYWND91QV' as const;

export const GOOGLE_ADS_PRIMARY_ID = 'AW-17962563730';

// ─── Named conversion event names (used as GTM trigger event names) ──────────
export const CONVERSION_EVENTS = {
  PHONE_CLICK: 'phone_click',
  BOOKING_COMPLETE: 'booking_complete',
  CONSULTATION_FORM_SUBMIT: 'consultation_form_submit',
  STICKY_BOOKING_CLICK: 'sticky_booking_click',
  STICKY_BAR_DISMISS: 'sticky_bar_dismiss',
  HEADER_BOOKING_CLICK: 'header_booking_click',
  HEADER_NAV_CLICK: 'header_nav_click',
  LENS_QUIZ_START: 'lens_quiz_start',
  LENS_QUIZ_COMPLETE: 'lens_quiz_complete',
  QUIZ_SCHEDULE_NOW_CLICK: 'quiz_schedule_now_click',
  SIMULATOR_INTERACTION: 'simulator_interaction',
  CANDIDACY_CLICK: 'candidacy_click',
  SCROLL_DEPTH: 'scroll_depth',
} as const;

// ─── Type declarations ────────────────────────────────────────────────────────
declare global {
  interface Window {
    gtag?: (
      command: 'event' | 'config' | 'js' | 'set' | 'consent',
      action: string,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: object[];
    __lastMecTransactionId?: string;
    __mec_forwarded_numbers?: Record<string, { formatted: string; mobile?: string }>;
    __mecApplyGfnDom?: (original: string, formatted: string, mobile?: string) => void;
    CallTrk?: { swap?: () => void };
  }
}

// Global store for forwarded numbers so React state and static office cards stay synced
if (typeof window !== 'undefined') {
  window.__mec_forwarded_numbers = window.__mec_forwarded_numbers || {};
}

// Ensures gtag commands always queue onto window.dataLayer as Arguments even if gtag.js is still loading
const callGtag = (
  command: 'event' | 'config' | 'js' | 'set' | 'consent',
  action: string,
  params?: Record<string, unknown>
) => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  if (params !== undefined) {
    window.gtag(command, action, params);
  } else {
    window.gtag(command, action);
  }
};

// ─── GA4 Page View Tracking for Next.js App Router ───────────────────────────
export const pageview = (url: string, title?: string) => {
  if (typeof window === 'undefined') return;

  const pageTitle = title || document.title;
  const cleanLocation = buildCleanUrl(window.location.href, window.location.origin);
  const parsedTarget = buildCleanUrl(url || cleanLocation.pathname, window.location.origin);
  const pagePath = parsedTarget.pathname || '/';
  const pageLocation = `${cleanLocation.origin}${pagePath}${cleanLocation.search}`;

  // Direct gtag page_view event on SPA route transitions (initial page_view fires in layout.tsx)
  callGtag('event', 'page_view', {
    page_path: pagePath,
    page_location: pageLocation,
    page_title: pageTitle,
    send_to: GA_MEASUREMENT_ID,
  });
};

// ─── Track custom GA4 / GTM events ───────────────────────────────────────────
export const trackEvent = ({
  action,
  category,
  label,
  value,
  customParams = {},
}: {
  action: string;
  category: string;
  label?: string;
  value?: number;
  customParams?: Record<string, unknown>;
}) => {
  if (typeof window === 'undefined') return;

  const tracking = getTrackingParams();
  const attributionParams: Record<string, unknown> = {
    ...(tracking.utm_term ? { utm_term: tracking.utm_term } : {}),
    ...(tracking.utm_content ? { utm_content: tracking.utm_content } : {}),
    ...(tracking.utm_campaign ? { utm_campaign: tracking.utm_campaign } : {}),
    ...(tracking.loc ? { office_location: tracking.loc } : {}),
  };
  const mergedCustomParams = {
    ...attributionParams,
    ...customParams,
  };

  // Direct gtag execution targeting configured GA4 Measurement ID
  callGtag('event', action, {
    event_category: category,
    event_label: label,
    value: value,
    send_to: GA_MEASUREMENT_ID,
    ...mergedCustomParams,
  });

  // Automatically map to GA4 Recommended Standard Events
  if (action === CONVERSION_EVENTS.BOOKING_COMPLETE) {
    callGtag('event', 'schedule_appointment', {
      event_category: category,
      event_label: label,
      currency: 'USD',
      value: value ?? 500,
      appointment_type: 'cataract_iol_consultation',
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
    callGtag('event', 'generate_lead', {
      event_category: category,
      event_label: label,
      currency: 'USD',
      value: value ?? 500,
      lead_type: 'consultation_complete',
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
  } else if (action === CONVERSION_EVENTS.PHONE_CLICK) {
    callGtag('event', 'contact', {
      method: 'phone',
      event_category: category,
      event_label: label,
      phone_number: label,
      currency: 'USD',
      value: value ?? 200,
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
  } else if (action === CONVERSION_EVENTS.LENS_QUIZ_COMPLETE || action === 'quiz_complete') {
    callGtag('event', 'select_content', {
      content_type: 'lens_quiz_recommendation',
      item_id: label,
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
  } else if (action === CONVERSION_EVENTS.LENS_QUIZ_START) {
    callGtag('event', 'tutorial_begin', {
      tutorial_id: 'lens_selection_quiz',
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
  } else if (action === CONVERSION_EVENTS.SIMULATOR_INTERACTION) {
    callGtag('event', 'select_content', {
      content_type: 'vision_simulator',
      item_id: label,
      send_to: GA_MEASUREMENT_ID,
      ...mergedCustomParams,
    });
  }
};

// ─── Dedicated GA4 Healthcare Interaction Trackers ───────────────────────────
export interface UserDataForConversions {
  email?: string;
  phone?: string;
  firstName?: string;
  lastName?: string;
}

export const setEnhancedConversionsUserData = (userData: UserDataForConversions) => {
  if (typeof window === 'undefined') return;

  const normalizedData: Record<string, unknown> = {};

  if (userData.email?.trim()) {
    normalizedData.email = userData.email.trim().toLowerCase();
  }

  if (userData.phone) {
    const digits = userData.phone.replace(/\D/g, '');
    if (digits.length >= 7) {
      normalizedData.phone_number =
        digits.length === 10
          ? `+1${digits}`
          : digits.length === 11 && digits.startsWith('1')
            ? `+${digits}`
            : `+${digits}`;
    }
  }

  // Enhanced Conversions requires postal_code whenever address is included; our forms only collect email/phone as primary identifiers.

  if (Object.keys(normalizedData).length === 0) return;

  callGtag('set', 'user_data', normalizedData);
};

let lastPhoneClickTime = 0;

export const trackPhoneClick = (source: string, phoneNumber?: string) => {
  const now = Date.now();
  if (now - lastPhoneClickTime < 1500) {
    return;
  }
  lastPhoneClickTime = now;

  const transactionId = `mec_phone_${now}_${Math.random().toString(36).slice(2, 8)}`;

  trackEvent({
    action: CONVERSION_EVENTS.PHONE_CLICK,
    category: 'Conversion',
    label: source,
    value: 200,
    customParams: {
      transaction_id: transactionId,
      ...(phoneNumber ? { phone_number: phoneNumber } : {}),
    },
  });

  // Fire Google Ads Phone Call conversion only on mobile/touch dialer devices so desktop misclicks do not skew Smart Bidding
  const isDialerDevice =
    typeof window !== 'undefined' &&
    (window.innerWidth < 1024 ||
      /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
      Boolean(window.matchMedia?.('(pointer: coarse)').matches));

  if (isDialerDevice) {
    // Fire click-to-call conversion on mobile/touch dialer devices alongside Google Forwarding Numbers
    trackAdsConversion(GOOGLE_ADS_CONVERSIONS.PHONE_CALL, 200, 'USD', transactionId);
  }
};

const RAW_OFFICE_PHONE_DIGITS = ['9733220100', '9736257970', '9738775534'] as const;

export const extractDialedPhone = (
  anchor: HTMLAnchorElement | null,
  fallbackDisplay: string
): string => {
  const rawHref = anchor?.getAttribute('href') || '';
  const dialed = rawHref.replace(/^tel:/i, '').trim();
  if (!dialed) return fallbackDisplay;
  const digits = dialed.replace(/\D/g, '');
  if (RAW_OFFICE_PHONE_DIGITS.some((officeDigits) => digits.endsWith(officeDigits))) {
    return fallbackDisplay;
  }
  return dialed;
};

const GFN_TARGETS = [
  {
    sendTo: 'AW-17962563730/3e7vCK70ic0dEJLxm_VC',
    number: '(973) 322-0100',
  },
  {
    sendTo: 'AW-17962563730/KF5gCJ3cic0dEJLxm_VC',
    number: '(973) 625-7970',
  },
  {
    sendTo: 'AW-17962563730/jY2ECKjlvscdEJLxm_VC',
    number: '(973) 877-5534',
  },
] as const;

const toTelHref = (phone: string, fallbackDigits: string): string => {
  const cleaned = phone.trim();
  const hasPlus = cleaned.startsWith('+');
  const digits = cleaned.replace(/\D/g, '');
  if (!digits) return `tel:${fallbackDigits}`;
  return `tel:${hasPlus ? `+${digits}` : digits}`;
};

const applyForwardedNumberToDom = (original: string, formatted: string, mobile?: string) => {
  if (typeof document === 'undefined') return;
  const origDigits = original.replace(/\D/g, '').slice(-10);
  if (origDigits.length !== 10 || !formatted) return;

  const newHref = toTelHref(mobile || formatted, origDigits);
  const phoneRegex = new RegExp(
    `\\(?${origDigits.slice(0, 3)}\\)?[\\s.\\-]?${origDigits.slice(3, 6)}[\\s.\\-]?${origDigits.slice(6, 10)}`,
    'g'
  );

  const anchors = document.querySelectorAll('a[href^="tel:"]');
  for (let i = 0; i < anchors.length; i++) {
    const anchor = anchors[i];
    const currentDigits = (anchor.getAttribute('href') || '').replace(/\D/g, '');
    if (!currentDigits.endsWith(origDigits)) continue;

    anchor.setAttribute('href', newHref);
    const aria = anchor.getAttribute('aria-label');
    if (aria && phoneRegex.test(aria)) {
      phoneRegex.lastIndex = 0;
      anchor.setAttribute('aria-label', aria.replace(phoneRegex, formatted));
    }

    const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT);
    let node: Node | null = walker.nextNode();
    while (node) {
      if (node.nodeValue && phoneRegex.test(node.nodeValue)) {
        phoneRegex.lastIndex = 0;
        node.nodeValue = node.nodeValue.replace(phoneRegex, formatted);
      }
      node = walker.nextNode();
    }
  }
};

if (typeof window !== 'undefined') {
  window.__mecApplyGfnDom = applyForwardedNumberToDom;
}

export const recordGoogleForwardingNumber = (
  original: string,
  formatted: string,
  mobile?: string
) => {
  if (typeof window === 'undefined' || !formatted?.trim()) return;
  window.__mec_forwarded_numbers = window.__mec_forwarded_numbers || {};
  const prev = window.__mec_forwarded_numbers[original];
  const nextFormatted = formatted.trim();
  const nextMobile = mobile?.trim() || undefined;
  const changed = !prev || prev.formatted !== nextFormatted || prev.mobile !== nextMobile;

  window.__mec_forwarded_numbers[original] = {
    formatted: nextFormatted,
    ...(nextMobile ? { mobile: nextMobile } : {}),
  };

  applyForwardedNumberToDom(original, nextFormatted, nextMobile);

  if (changed) {
    window.dispatchEvent(
      new CustomEvent('mec-forwarded-number', {
        detail: { original, formatted: nextFormatted, mobile: nextMobile },
      })
    );
  }
};

let lastCallRailSwapAt = 0;

export const applyStoredGoogleForwardingNumbers = () => {
  if (typeof window === 'undefined') return;
  if (window.__mec_forwarded_numbers) {
    const entries = Object.entries(window.__mec_forwarded_numbers);
    for (const [original, value] of entries) {
      if (value?.formatted) {
        applyForwardedNumberToDom(original, value.formatted, value.mobile);
      }
    }
  }
  const now = Date.now();
  if (typeof window.CallTrk?.swap === 'function' && now - lastCallRailSwapAt > 300) {
    lastCallRailSwapAt = now;
    window.requestAnimationFrame(() => {
      try {
        window.CallTrk?.swap?.();
      } catch {
        // Ignore CallRail swap errors
      }
    });
  }
};

let lastForwardingSwapAt = 0;

export const triggerGoogleForwardingSwap = (force = false) => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  applyStoredGoogleForwardingNumbers();

  const stored = window.__mec_forwarded_numbers || {};
  const allTargetsResolved = GFN_TARGETS.every((target) =>
    Boolean(stored[target.number]?.formatted)
  );
  if (!force && allTargetsResolved) return;

  const now = Date.now();
  if (!force && now - lastForwardingSwapAt < 600) return;
  lastForwardingSwapAt = now;
  try {
    for (const target of GFN_TARGETS) {
      if (!force && stored[target.number]?.formatted) continue;
      window.gtag('config', target.sendTo, {
        phone_conversion_number: target.number,
        phone_conversion_callback: (formatted: string, mobile?: string) => {
          recordGoogleForwardingNumber(target.number, formatted, mobile);
        },
      });
    }
  } catch {
    // Ignore Google Forwarding Number swap errors
  }
};

const PREMIUM_IOL_PATHS = [
  '/panoptix-pro',
  '/clareon-vivity',
  '/tecnis-puresee',
  '/compare-premium-iols',
] as const;

const PREMIUM_LENS_PATTERN = /(panoptix|vivity|puresee|trifocal|edof|multifocal|toric|premium)/i;
const STANDARD_LENS_PATTERN = /(monofocal|standard)/i;

export type ConsultationValueTier =
  'premium_iol_intent' | 'premium_iol_page' | 'standard_consult' | 'general_consult';

export const resolveConsultationConversionValue = ({
  pathname,
  lens,
  quizResult,
  storedLensKey,
}: {
  pathname?: string;
  lens?: string;
  quizResult?: string | null;
  storedLensKey?: string | null;
}): { value: number; tier: ConsultationValueTier } => {
  const lensText = (lens || '').trim();
  const quizText = (quizResult || '').trim();
  const storedKey = (storedLensKey || '').trim().toLowerCase();

  // Explicit standard/monofocal selection or quiz result overrides page-level premium pricing
  const explicitStandard =
    (STANDARD_LENS_PATTERN.test(lensText) && !PREMIUM_LENS_PATTERN.test(lensText)) ||
    (STANDARD_LENS_PATTERN.test(quizText) && !PREMIUM_LENS_PATTERN.test(quizText)) ||
    (storedKey === 'monofocal' && !PREMIUM_LENS_PATTERN.test(lensText));

  if (explicitStandard) {
    return { value: 200, tier: 'standard_consult' };
  }

  const explicitPremium =
    PREMIUM_LENS_PATTERN.test(lensText) ||
    PREMIUM_LENS_PATTERN.test(quizText) ||
    storedKey === 'panoptix' ||
    storedKey === 'vivity' ||
    storedKey === 'puresee';

  if (explicitPremium) {
    return { value: 500, tier: 'premium_iol_intent' };
  }

  const normalizedPath = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  if (PREMIUM_IOL_PATHS.includes(normalizedPath as (typeof PREMIUM_IOL_PATHS)[number])) {
    return { value: 500, tier: 'premium_iol_page' };
  }

  return { value: 200, tier: 'general_consult' };
};

export const trackConsultationBooking = (
  location: string,
  lens?: string,
  quizResult?: string | null,
  userData?: UserDataForConversions
) => {
  const transactionId = `mec_book_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  if (typeof window !== 'undefined') {
    window.__lastMecTransactionId = transactionId;
  }

  const storedQuiz = readStoredQuizSelection();
  const { value: conversionValue, tier: valueTier } = resolveConsultationConversionValue({
    pathname: typeof window !== 'undefined' ? window.location.pathname : '/',
    lens,
    quizResult: quizResult || storedQuiz.quizNote || null,
    storedLensKey: storedQuiz.lensKey,
  });

  if (userData) {
    try {
      setEnhancedConversionsUserData(userData);
    } catch {
      // Never block conversion firing on user_data normalization issues
    }
  }

  // Fire Google Ads conversion first so secondary GA4 tracking cannot delay or block it
  trackAdsConversion(
    GOOGLE_ADS_CONVERSIONS.BOOK_APPOINTMENT,
    conversionValue,
    'USD',
    transactionId
  );

  try {
    trackEvent({
      action: CONVERSION_EVENTS.BOOKING_COMPLETE,
      category: 'Conversion',
      label: `${location}${lens ? ` - ${lens}` : ''}`,
      value: conversionValue,
      customParams: {
        location,
        selected_lens: lens,
        value_tier: valueTier,
        transaction_id: transactionId,
        ...(quizResult ? { quiz_recommendation: quizResult } : {}),
        ...(userData?.email || userData?.phone ? { has_contact_data: true } : {}),
      },
    });
  } catch {
    // Isolate secondary GA4 errors from form completion flow
  }
};

export const trackScrollDepth = (percent: number) => {
  trackEvent({
    action: CONVERSION_EVENTS.SCROLL_DEPTH,
    category: 'Engagement',
    label: `${percent}%`,
    value: percent,
    customParams: { percent_scrolled: percent },
  });
};

export const trackQuizStart = () => {
  trackEvent({
    action: CONVERSION_EVENTS.LENS_QUIZ_START,
    category: 'Engagement',
    label: 'Lens Quiz Started',
  });
};

export const trackQuizComplete = (lensName: string, lensKey: string) => {
  trackEvent({
    action: CONVERSION_EVENTS.LENS_QUIZ_COMPLETE,
    category: 'Conversion',
    label: lensName,
    value: 250,
    customParams: {
      recommended_lens_key: lensKey,
      recommended_lens_name: lensName,
    },
  });
};

export const trackSimulatorInteraction = (lensKey: string, lighting: string, distance: string) => {
  trackEvent({
    action: CONVERSION_EVENTS.SIMULATOR_INTERACTION,
    category: 'Engagement',
    label: lensKey,
    customParams: {
      selected_lens: lensKey,
      lighting_condition: lighting,
      focal_distance: distance,
    },
  });
};

export const trackCandidacyClick = (source: string) => {
  trackEvent({
    action: CONVERSION_EVENTS.CANDIDACY_CLICK,
    category: 'Engagement',
    label: source,
  });
};

// ─── Google Ads Conversion Labels & Triggers ─────────────────────────────────
export const GOOGLE_ADS_CONVERSIONS = {
  BOOK_APPOINTMENT: 'AW-17962563730/Fy7LCKnX_4sdEJLxm_VC',
  PHONE_CALL: 'AW-17962563730/VQnXCPyTnI4dEJLxm_VC',
  PHONE_CALL_FORWARDING_LIVINGSTON: 'AW-17962563730/3e7vCK70ic0dEJLxm_VC',
  PHONE_CALL_FORWARDING_DENVILLE: 'AW-17962563730/KF5gCJ3cic0dEJLxm_VC',
  PHONE_CALL_FORWARDING_NEWARK: 'AW-17962563730/jY2ECKjlvscdEJLxm_VC',
} as const;

// ─── Track Google Ads conversion via gtag ────────────────────────────────────
export const trackAdsConversion = (
  conversionIdOrLabel: string,
  value?: number,
  currency: string = 'USD',
  transactionId?: string
) => {
  if (typeof window === 'undefined') return;

  const sendTo =
    conversionIdOrLabel === 'phone_click'
      ? GOOGLE_ADS_CONVERSIONS.PHONE_CALL
      : conversionIdOrLabel.startsWith('AW-')
        ? conversionIdOrLabel
        : `${GOOGLE_ADS_PRIMARY_ID}/${conversionIdOrLabel}`;

  callGtag('event', 'conversion', {
    send_to: sendTo,
    ...(value !== undefined ? { value } : {}),
    currency,
    ...(transactionId ? { transaction_id: transactionId } : {}),
  });
};
