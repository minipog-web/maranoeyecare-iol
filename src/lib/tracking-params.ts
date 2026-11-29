// Helper to capture and persist Google Ads Click IDs (GCLID, GBRAID, WBRAID) and UTM parameters
// Preserves attribution across multi-page navigation and SPAs for Offline Conversion Imports (OCI)

export type OfficeCity = 'Livingston' | 'Denville' | 'Newark';

export interface TrackingParams {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  referrer?: string;
  landing_page?: string;
  loc?: OfficeCity;
  is_paid?: boolean;
}

export interface OfficeContext {
  city: OfficeCity | null;
  phoneDisplay: string;
  phoneHref: string;
  conciergeLabel: string;
  heroLocationText: string;
  isPaid: boolean;
}

export interface NjOfficeStatus {
  isOpen: boolean;
  badgeText: string;
}

const STORAGE_KEY = 'mec_tracking_params';

function normalizeOfficeLoc(rawLoc: string | null): OfficeCity | undefined {
  if (!rawLoc) return undefined;
  const val = rawLoc.toLowerCase();
  if (/denville|morris|rockaway|mountain|randolph/.test(val)) return 'Denville';
  if (/livingston|short|millburn|summit|essex/.test(val)) return 'Livingston';
  if (/newark/.test(val)) return 'Newark';
  return undefined;
}

export function captureTrackingParams(): TrackingParams {
  if (typeof window === 'undefined') return {};

  try {
    const urlParams = new URLSearchParams(window.location.search);
    const currentParams: TrackingParams = {};

    const gclid = urlParams.get('gclid');
    const gbraid = urlParams.get('gbraid');
    const wbraid = urlParams.get('wbraid');
    const utmSource = urlParams.get('utm_source');
    const utmMedium = urlParams.get('utm_medium');
    const utmCampaign = urlParams.get('utm_campaign');
    const utmTerm = urlParams.get('utm_term');
    const utmContent = urlParams.get('utm_content');
    const loc = normalizeOfficeLoc(urlParams.get('loc'));

    if (gclid) currentParams.gclid = gclid;
    if (gbraid) currentParams.gbraid = gbraid;
    if (wbraid) currentParams.wbraid = wbraid;
    if (utmSource) currentParams.utm_source = utmSource;
    if (utmMedium) currentParams.utm_medium = utmMedium;
    if (utmCampaign) currentParams.utm_campaign = utmCampaign;
    if (utmTerm) currentParams.utm_term = utmTerm;
    if (utmContent) currentParams.utm_content = utmContent;
    if (loc) currentParams.loc = loc;

    const isCurrentPaid = Boolean(
      gclid || gbraid || wbraid || (utmMedium && /^(cpc|ppc|paid)$/i.test(utmMedium.trim()))
    );
    if (isCurrentPaid) currentParams.is_paid = true;

    let existingParams: TrackingParams = {};
    const stored = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        existingParams = JSON.parse(stored);
      } catch {
        // Ignore parse error
      }
    }

    const mergedParams: TrackingParams = {
      ...existingParams,
      ...currentParams,
      is_paid: Boolean(currentParams.is_paid || existingParams.is_paid),
      landing_page: existingParams.landing_page || window.location.pathname,
      referrer: existingParams.referrer || document.referrer || undefined,
    };

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(mergedParams));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedParams));

    return mergedParams;
  } catch (e) {
    console.warn('Could not capture tracking parameters:', e);
    return {};
  }
}

export function getTrackingParams(): TrackingParams {
  if (typeof window === 'undefined') return {};

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.warn('Could not read tracking parameters:', e);
  }

  return captureTrackingParams();
}

export function getOfficeContext(): OfficeContext {
  if (typeof window === 'undefined') {
    return {
      city: null,
      phoneDisplay: '(973) 322-0100',
      phoneHref: 'tel:9733220100',
      conciergeLabel: 'Surgical Concierge',
      heroLocationText: 'Livingston, Denville & Newark, NJ',
      isPaid: false,
    };
  }

  const params = captureTrackingParams();
  const city = params.loc ?? null;
  const isPaid = Boolean(params.is_paid);

  if (city === 'Denville') {
    return {
      city,
      phoneDisplay: '(973) 625-7970',
      phoneHref: 'tel:9736257970',
      conciergeLabel: 'Denville Concierge',
      heroLocationText: 'Denville & Morris County, NJ',
      isPaid,
    };
  }

  if (city === 'Newark') {
    return {
      city,
      phoneDisplay: '(973) 877-5534',
      phoneHref: 'tel:9738775534',
      conciergeLabel: 'Newark Concierge',
      heroLocationText: 'Newark & Essex County, NJ',
      isPaid,
    };
  }

  if (city === 'Livingston') {
    return {
      city,
      phoneDisplay: '(973) 322-0100',
      phoneHref: 'tel:9733220100',
      conciergeLabel: 'Livingston Concierge',
      heroLocationText: 'Livingston & Short Hills, NJ',
      isPaid,
    };
  }

  return {
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Surgical Concierge',
    heroLocationText: isPaid ? 'Livingston & Denville, NJ' : 'Livingston, Denville & Newark, NJ',
    isPaid,
  };
}

export function getNjOfficeStatus(now: Date = new Date()): NjOfficeStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = (hour === 24 ? 0 : hour) * 60 + minute;

    let isOpen = false;
    if (weekday === 'Mon' || weekday === 'Tue' || weekday === 'Thu') {
      isOpen = totalMinutes >= 8 * 60 + 30 && totalMinutes < 17 * 60;
    } else if (weekday === 'Wed') {
      isOpen = totalMinutes >= 9 * 60 && totalMinutes < 19 * 60;
    } else if (weekday === 'Fri') {
      isOpen = totalMinutes >= 8 * 60 && totalMinutes < 16 * 60;
    }

    return isOpen
      ? { isOpen: true, badgeText: 'NJ Desk Open Now · <15m Callback' }
      : { isOpen: false, badgeText: 'Next-Morning Priority Callback' };
  } catch {
    return { isOpen: false, badgeText: 'Same-Day Callback' };
  }
}
