// Google Tag Manager & Google Analytics (GA4) helper functions
// Optimized for Google Analytics 4 standard events, Consent Mode v2, and Next.js App Router

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID &&
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID !== 'your-google-analytics-id-here'
    ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
    : 'G-1YBZ7BFJ4C';

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || 'GTM-PB9D9RHS';

export const GOOGLE_ADS_PRIMARY_ID = 'AW-17962563730';
export const GOOGLE_ADS_SECONDARY_ID = 'AW-18197167741';

// Google Tag Gateway / Server-Side Tagging first-party endpoint configuration
export const TAG_GATEWAY_URL =
  process.env.NEXT_PUBLIC_TAG_GATEWAY_URL || 'https://www.googletagmanager.com';

// ─── Named conversion event names (used as GTM trigger event names) ──────────
export const CONVERSION_EVENTS = {
  PHONE_CLICK: 'phone_click',
  BOOKING_STEP_1: 'booking_step_1_complete',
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
    CallRail?: unknown;
    CallTrk?: {
      swap?: (element?: HTMLElement) => void;
      [key: string]: unknown;
    };
  }
}

// ─── GA4 Page View Tracking for Next.js App Router ───────────────────────────
export const pageview = (url: string, title?: string) => {
  if (typeof window === 'undefined') return;

  const pageTitle = title || document.title;
  const pageLocation = window.location.href;

  // 1. Push to dataLayer for GTM GA4 Configuration Tag
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_view',
    page_path: url,
    page_location: pageLocation,
    page_title: pageTitle,
    send_to: GA_MEASUREMENT_ID,
  });

  // 2. Direct gtag page_view event (send_page_view is false in layout config, so fire once here)
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: url,
      page_location: pageLocation,
      page_title: pageTitle,
      send_to: GA_MEASUREMENT_ID,
    });
  }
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

  // Primary: push to GTM dataLayer
  window.dataLayer = window.dataLayer || [];
  const eventPayload: Record<string, unknown> = {
    event: action,
    eventCategory: category,
    eventLabel: label,
    eventValue: value,
    measurement_id: GA_MEASUREMENT_ID,
    ...customParams,
  };
  window.dataLayer.push(eventPayload);

  // Fallback / Direct gtag execution targeting configured GA4 Measurement ID
  if (typeof window.gtag === 'function') {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
      send_to: GA_MEASUREMENT_ID,
      ...customParams,
    });

    // Automatically map to GA4 Recommended Standard Events
    if (action === CONVERSION_EVENTS.BOOKING_STEP_1) {
      window.gtag('event', 'generate_lead', {
        event_category: category,
        event_label: label,
        currency: 'USD',
        value: value ?? 150,
        lead_type: 'consultation_step1',
        preferred_location: label,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.BOOKING_COMPLETE) {
      window.gtag('event', 'schedule_appointment', {
        event_category: category,
        event_label: label,
        currency: 'USD',
        value: value ?? 500,
        appointment_type: 'cataract_iol_consultation',
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
      window.gtag('event', 'generate_lead', {
        event_category: category,
        event_label: label,
        currency: 'USD',
        value: value ?? 500,
        lead_type: 'consultation_complete',
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.PHONE_CLICK) {
      window.gtag('event', 'contact', {
        method: 'phone',
        event_category: category,
        event_label: label,
        phone_number: label,
        currency: 'USD',
        value: value ?? 200,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.LENS_QUIZ_COMPLETE || action === 'quiz_complete') {
      window.gtag('event', 'qualify_lead', {
        lead_score: 95,
        recommended_lens: label,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
      window.gtag('event', 'select_content', {
        content_type: 'lens_quiz_recommendation',
        item_id: label,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.LENS_QUIZ_START) {
      window.gtag('event', 'tutorial_begin', {
        tutorial_id: 'lens_selection_quiz',
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.SIMULATOR_INTERACTION) {
      window.gtag('event', 'select_content', {
        content_type: 'vision_simulator',
        item_id: label,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    } else if (action === CONVERSION_EVENTS.SCROLL_DEPTH) {
      window.gtag('event', 'scroll', {
        percent_scrolled: value,
        send_to: GA_MEASUREMENT_ID,
        ...customParams,
      });
    }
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

  if (userData.email) {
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

  if (userData.firstName || userData.lastName) {
    const address: Record<string, string> = { country: 'US' };
    if (userData.firstName?.trim()) address.first_name = userData.firstName.trim().toLowerCase();
    if (userData.lastName?.trim()) address.last_name = userData.lastName.trim().toLowerCase();
    normalizedData.address = address;
  }

  if (Object.keys(normalizedData).length === 0) return;

  // 1. Set directly on gtag for Google Ads Enhanced Conversions
  if (typeof window.gtag === 'function') {
    window.gtag('set', 'user_data', normalizedData);
  }

  // 2. Push to dataLayer for GTM User-Provided Data variable
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'enhanced_conversion_data',
    user_data: normalizedData,
  });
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
      navigator.maxTouchPoints > 1);

  if (isDialerDevice) {
    trackAdsConversion(GOOGLE_ADS_CONVERSIONS.PHONE_CALL, 200, 'USD', transactionId);

    if (typeof window.gtag === 'function') {
      window.gtag('event', CONVERSION_EVENTS.PHONE_CLICK, {
        send_to: GOOGLE_ADS_PRIMARY_ID,
        event_category: 'Conversion',
        event_label: source,
        value: 200,
        currency: 'USD',
        transaction_id: transactionId,
        ...(phoneNumber ? { phone_number: phoneNumber } : {}),
      });
    }
  }
};

export const trackConsultationBooking = (
  location: string,
  lens?: string,
  quizResult?: string | null,
  userData?: UserDataForConversions
) => {
  if (userData) {
    setEnhancedConversionsUserData(userData);
  }

  const transactionId = `mec_book_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  // Clean GTM dataLayer event for consultation_form_submit triggers & Google Ads tags
  if (typeof window !== 'undefined') {
    window.__lastMecTransactionId = transactionId;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: CONVERSION_EVENTS.CONSULTATION_FORM_SUBMIT,
      form_name: 'consultation',
      preferred_location: location,
      selected_lens: lens || 'Not specified',
      transaction_id: transactionId,
      value: 500,
      currency: 'USD',
      ...(quizResult ? { quiz_recommendation: quizResult } : {}),
    });
  }

  trackEvent({
    action: CONVERSION_EVENTS.BOOKING_COMPLETE,
    category: 'Conversion',
    label: `${location}${lens ? ` - ${lens}` : ''}`,
    value: 500,
    customParams: {
      location,
      selected_lens: lens,
      transaction_id: transactionId,
      ...(quizResult ? { quiz_recommendation: quizResult } : {}),
      ...(userData?.email || userData?.phone ? { has_contact_data: true } : {}),
    },
  });
  trackAdsConversion(GOOGLE_ADS_CONVERSIONS.BOOK_APPOINTMENT, 500, 'USD', transactionId);
};

export const trackLeadStep1 = (
  location: string,
  lens?: string,
  userData?: UserDataForConversions
) => {
  if (userData) {
    setEnhancedConversionsUserData(userData);
  }

  const transactionId = `mec_lead1_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  trackEvent({
    action: CONVERSION_EVENTS.BOOKING_STEP_1,
    category: 'Engagement',
    label: location,
    value: 150,
    customParams: {
      location,
      transaction_id: transactionId,
      ...(lens ? { selected_lens: lens } : {}),
    },
  });
  trackAdsConversion(GOOGLE_ADS_CONVERSIONS.LEAD_FORM, 150, 'USD', transactionId);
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
  trackAdsConversion(
    GOOGLE_ADS_CONVERSIONS.LEAD_FORM,
    150,
    'USD',
    `mec_quiz_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  );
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
  LEAD_FORM: 'AW-17962563730/P12NCJ6IgdwcEJLxm_VC',
  BOOK_APPOINTMENT: 'AW-17962563730/Fy7LCKnX_4sdEJLxm_VC',
  BOOK_APPOINTMENT_SECONDARY: 'AW-17962563730/IsEZCL66_dscEJLxm_VC',
  PHONE_CALL: 'AW-17962563730/VQnXCPyTnI4dEJLxm_VC',
} as const;

// ─── Track Google Ads conversion via gtag and GTM dataLayer ──────────────────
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
        : `AW-17962563730/${conversionIdOrLabel}`;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'ads_conversion',
    conversionLabel: conversionIdOrLabel,
    send_to: sendTo,
    value: value,
    currency: currency,
    ...(transactionId ? { transaction_id: transactionId } : {}),
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', {
      send_to: sendTo,
      value: value,
      currency: currency,
      ...(transactionId ? { transaction_id: transactionId } : {}),
    });
  }
};
