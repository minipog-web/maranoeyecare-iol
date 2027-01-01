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
  loc_phys?: string;
  loc_int?: string;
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
  isSameDayCallback: boolean;
  isHoliday?: boolean;
  holidayName?: string;
  badgeText: string;
  shortStatus: string;
}

export interface HeroMessageMatch {
  badgeText: string;
  intentTag:
    | 'cost'
    | 'astigmatism'
    | 'laser'
    | 'vivity'
    | 'panoptix'
    | 'puresee'
    | 'multifocal'
    | 'symptoms'
    | 'surgeon'
    | 'livingston'
    | 'denville'
    | 'newark'
    | 'default';
  heroTitleLine1?: string;
  heroTitleLine2?: string;
  contextCallout?: string;
}

const STORAGE_KEY = 'mec_tracking_params';
const DTR_SESSION_KEY = 'mec_dtr_session';
const SINGLETON_TRACKING_PARAM_RE = /^(gclid|gbraid|wbraid|utm_[a-z_]+|keyword|loc_phys|loc_int)$/i;

// Official Google Ads Geo Target Criteria IDs (geotargets-2026-10-06.csv)
// Central/West/North Morris County + Sussex/Warren towns & ZIPs closest to 16 Pocono Rd, Denville
const DENVILLE_GEO_IDS = new Set<string>([
  // County-level fallbacks
  '9058690', // Morris County
  '9058695', // Sussex County
  '9058697', // Warren County
  // Cities, Townships & Neighborhoods
  '1022095', // Denville
  '1022280', // Morristown
  '1022279', // Morris Plains
  '9052477', // Morris Township
  '1022329', // Parsippany-Troy Hills
  '9197263', // Parsippany
  '1022367', // Randolph
  '1022383', // Rockaway
  '9052761', // Rockaway Township
  '1022286', // Mountain Lakes
  '1022041', // Boonton
  '9051620', // Boonton Township
  '1022096', // Dover
  '1022268', // Mine Hill Township
  '1022474', // Wharton
  '1022067', // Cedar Knolls
  '1022475', // Whippany
  '9052099', // Hanover
  '1022275', // Montville
  '1022443', // Towaco
  '1022205', // Lake Hiawatha
  '1022220', // Lincoln Park
  '1022340', // Pequannock Township
  '1022355', // Pompton Plains
  '1022379', // Riverdale
  '1022057', // Butler
  '9052244', // Kinnelon
  '9052783', // Roxbury Township
  '1022432', // Succasunna
  '1022216', // Ledgewood
  '1022210', // Landing
  '1022201', // Kenvil
  '1022281', // Mount Arlington
  '9052486', // Mount Olive
  '1022054', // Budd Lake
  '1022125', // Flanders
  '1022293', // Netcong
  '1022424', // Stanhope
  '1022255', // Mendham
  '9218203', // Mendham Township
  '1022071', // Chester
  '9051722', // Chester Township
  '1022231', // Long Valley
  '9052200', // Jefferson
  '1022206', // Lake Hopatcong
  '1022311', // Oak Ridge
  '1022299', // New Vernon
  '1022153', // Green Village
  // Morris/Denville-area Postal Codes
  '9003467', // 07005 Boonton
  '9003492', // 07034 Lake Hiawatha
  '9003493', // 07035 Lincoln Park
  '9003501', // 07045 Montville
  '9003502', // 07046 Mountain Lakes
  '9003506', // 07054 Parsippany
  '9003532', // 07082 Towaco
  '9003570', // 07405 Kinnelon/Butler
  '9003589', // 07440 Pequannock
  '9003591', // 07444 Pompton Plains
  '9003596', // 07457 Riverdale
  '9003700', // 07801 Dover
  '9003701', // 07803 Mine Hill
  '9003709', // 07828 Budd Lake
  '9003712', // 07834 Denville
  '9003713', // 07836 Flanders
  '9003715', // 07840 Hackettstown
  '9003720', // 07847 Kenvil
  '9003722', // 07849 Lake Hopatcong
  '9003723', // 07850 Landing
  '9003725', // 07852 Ledgewood
  '9003726', // 07853 Long Valley
  '9003727', // 07856 Mount Arlington
  '9003728', // 07857 Netcong
  '9003732', // 07866 Rockaway
  '9003733', // 07869 Randolph
  '9003736', // 07876 Succasunna
  '9003740', // 07885 Wharton
  '9003747', // 07927 Cedar Knolls
  '9003749', // 07930 Chester
  '9003759', // 07945 Mendham
  '9003761', // 07950 Morris Plains
  '9003762', // 07960 Morristown
  '9003764', // 07976 New Vernon
  '9003768', // 07980 Stirling
  '9003769', // 07981 Whippany
]);

// Towns & counties closest to 200 S. Orange Ave, Livingston
const LIVINGSTON_GEO_IDS = new Set<string>([
  '9058684', // Essex County
  '9058696', // Union County
  '1022228', // Livingston
  '1022406', // Short Hills
  '1022263', // Millburn
  '1022433', // Summit
  '1022470', // West Orange
  '1022244', // Maplewood
  '1022387', // Roseland
  '1022116', // Essex Fells
  '1022059', // Caldwell
  '9053105', // West Caldwell
  '9190719', // North Caldwell
  '1022451', // Verona
  '1022066', // Cedar Grove
  '1022273', // Montclair
  '9060562', // Upper Montclair
  '1022120', // Fairfield
  '9218894', // Fairfield
  '1022423', // Springfield
  '9190125', // Springfield
  '1022298', // New Providence
  '1022030', // Berkeley Heights
  '1022037', // Bloomfield
  '1022147', // Glen Ridge
  '1022310', // Nutley
  // Southeast Morris border towns ~3-6 miles from Livingston (closer than Denville)
  '1022128', // Florham Park
  '1022100', // East Hanover
  '1022069', // Chatham
  '9051718', // Chatham Township
  '1022235', // Madison
  '1022344', // Pine Brook
  '9003509', // 07058 Pine Brook
  '9003748', // 07928 Chatham
  '9003751', // 07932 Florham Park
  '9003755', // 07936 East Hanover
  '9003758', // 07940 Madison
]);

export function resolveOfficeCityFromGeoId(rawGeoId?: string | null): OfficeCity | null {
  if (!rawGeoId) return null;
  const cleaned = rawGeoId.trim();
  if (!cleaned || !/^\d+$/.test(cleaned)) return null;
  if (DENVILLE_GEO_IDS.has(cleaned)) return 'Denville';
  if (LIVINGSTON_GEO_IDS.has(cleaned)) return 'Livingston';
  return null;
}

function normalizeOfficeLoc(rawLoc: string | null): OfficeCity | undefined {
  if (!rawLoc) return undefined;
  const val = rawLoc.toLowerCase();
  if (
    /denville|morris|rockaway|mountain lakes|randolph|parsippany|boonton|dover|whippany|cedar knolls|montville|roxbury|succasunna|wharton|mendham|chester|kinnelon|hanover/.test(
      val
    )
  ) {
    // Keep East Hanover explicitly routed to Livingston (3-4 mi away)
    if (/east hanover/.test(val)) return 'Livingston';
    return 'Denville';
  }
  if (
    /livingston|short hills|short|millburn|summit|west orange|maplewood|south orange|roseland|caldwell|verona|montclair|essex|florham park|chatham|madison|pine brook/.test(
      val
    )
  ) {
    return 'Livingston';
  }
  if (/newark/.test(val)) return 'Newark';
  return undefined;
}

/**
 * Parses a URL (or relative path) and normalizes malformed query strings:
 * - Repairs stray `?` characters inside the query string (e.g., `?loc=Livingston?loc=Livingston`)
 * - Deduplicates `loc` (canonicalized via `normalizeOfficeLoc`) and attribution params
 * - Preserves pathname, other query params, and `#hash` fragments
 */
export function buildCleanUrl(rawHref: string, baseOrigin?: string): URL {
  const fallbackOrigin =
    baseOrigin ||
    (typeof window !== 'undefined' ? window.location.origin : 'https://premium-iol.maranoeye.com');
  const url = new URL(rawHref, fallbackOrigin);

  if (url.search) {
    const normalizedQuery = url.search.slice(1).replace(/\?/g, '&');
    const rawParams = new URLSearchParams(normalizedQuery);
    const cleanParams = new URLSearchParams();

    rawParams.forEach((value, key) => {
      const trimmedKey = key.trim();
      if (!trimmedKey) return;

      if (trimmedKey.toLowerCase() === 'loc') {
        const canonicalLoc = normalizeOfficeLoc(value) ?? value.trim();
        if (canonicalLoc) {
          cleanParams.set('loc', canonicalLoc);
        }
        return;
      }

      if (SINGLETON_TRACKING_PARAM_RE.test(trimmedKey)) {
        cleanParams.set(trimmedKey, value);
        return;
      }

      if (!cleanParams.getAll(trimmedKey).includes(value)) {
        cleanParams.append(trimmedKey, value);
      }
    });

    url.search = cleanParams.toString();
  }

  return url;
}

/**
 * Normalizes `window.location` in place using `URL` / `URLSearchParams` if malformed
 * query syntax or duplicate `loc` / tracking parameters are detected.
 */
export function sanitizeBrowserUrl(): URL | null {
  if (typeof window === 'undefined') return null;

  try {
    const url = buildCleanUrl(window.location.href, window.location.origin);
    const nextRelative = `${url.pathname}${url.search}${url.hash}`;
    const currentRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextRelative !== currentRelative) {
      window.history.replaceState(window.history.state ?? {}, '', nextRelative);
    }

    return url;
  } catch {
    return null;
  }
}

/**
 * Safely updates `?loc=` in the browser URL and persisted storage using `URLSearchParams`,
 * preserving existing UTM/GCLID params and `#hash` fragments.
 */
export function setUrlLocationParam(selectedLocation: string): void {
  const canonicalLoc = normalizeOfficeLoc(selectedLocation);
  if (!canonicalLoc || typeof window === 'undefined') return;

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY);
    const existingParams: TrackingParams = stored ? JSON.parse(stored) : {};
    const nextParams: TrackingParams = { ...existingParams, loc: canonicalLoc };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextParams));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextParams));

    const dtrStored = sessionStorage.getItem(DTR_SESSION_KEY);
    const existingDtr: TrackingParams = dtrStored ? JSON.parse(dtrStored) : {};
    const nextDtr: TrackingParams = { ...existingDtr, loc: canonicalLoc };
    sessionStorage.setItem(DTR_SESSION_KEY, JSON.stringify(nextDtr));
  } catch {
    // Ignore storage restrictions
  }

  try {
    const url = buildCleanUrl(window.location.href, window.location.origin);
    url.searchParams.set('loc', canonicalLoc);
    window.history.replaceState(
      window.history.state ?? {},
      '',
      `${url.pathname}${url.search}${url.hash}`
    );
  } catch {
    // Ignore history API restrictions
  }

  try {
    window.dispatchEvent(new CustomEvent('mec-office-change', { detail: canonicalLoc }));
  } catch {
    // Ignore event dispatch restrictions
  }
}

/**
 * Updates the URL `#hash` fragment (or clears it when `null`) while preserving
 * the current pathname and all query parameters.
 */
export function updateUrlHash(hash: string | null): void {
  if (typeof window === 'undefined') return;

  try {
    const url = buildCleanUrl(window.location.href, window.location.origin);
    url.hash = hash ? `#${hash.replace(/^#/, '')}` : '';
    window.history.pushState(
      window.history.state ?? {},
      '',
      `${url.pathname}${url.search}${url.hash}`
    );
  } catch {
    // Ignore history API restrictions
  }
}

export function captureTrackingParams(): TrackingParams {
  if (typeof window === 'undefined') return {};

  try {
    const cleanUrl = sanitizeBrowserUrl();
    const urlParams = cleanUrl
      ? cleanUrl.searchParams
      : new URLSearchParams(window.location.search);
    const currentParams: TrackingParams = {};

    const gclid = urlParams.get('gclid');
    const gbraid = urlParams.get('gbraid');
    const wbraid = urlParams.get('wbraid');
    const utmSource = urlParams.get('utm_source');
    const utmMedium = urlParams.get('utm_medium');
    const utmCampaign = urlParams.get('utm_campaign');
    const utmTerm = urlParams.get('utm_term') || urlParams.get('keyword');
    const utmContent = urlParams.get('utm_content');
    const locPhys = urlParams.get('loc_phys') || urlParams.get('loc_physical_ms');
    const locInt = urlParams.get('loc_int') || urlParams.get('loc_interest_ms');
    const explicitLoc = normalizeOfficeLoc(urlParams.get('loc'));
    const inferredGeoLoc =
      resolveOfficeCityFromGeoId(locInt) ??
      resolveOfficeCityFromGeoId(locPhys) ??
      inferCityFromTerm((utmTerm || '').toLowerCase()) ??
      undefined;
    const loc = explicitLoc ?? inferredGeoLoc;

    if (gclid) currentParams.gclid = gclid;
    if (gbraid) currentParams.gbraid = gbraid;
    if (wbraid) currentParams.wbraid = wbraid;
    if (utmSource) currentParams.utm_source = utmSource;
    if (utmMedium) currentParams.utm_medium = utmMedium;
    if (utmCampaign) currentParams.utm_campaign = utmCampaign;
    if (utmTerm) currentParams.utm_term = utmTerm;
    if (utmContent) currentParams.utm_content = utmContent;
    if (locPhys) currentParams.loc_phys = locPhys.trim();
    if (locInt) currentParams.loc_int = locInt.trim();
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

    let existingSessionDtr: TrackingParams = {};
    const dtrStored = sessionStorage.getItem(DTR_SESSION_KEY);
    if (dtrStored) {
      try {
        existingSessionDtr = JSON.parse(dtrStored);
      } catch {
        // Ignore parse error
      }
    }

    const nextSessionDtr: TrackingParams = {
      ...existingSessionDtr,
      ...currentParams,
      is_paid: Boolean(currentParams.is_paid || existingSessionDtr.is_paid),
      landing_page: existingSessionDtr.landing_page || window.location.pathname,
      referrer: existingSessionDtr.referrer || document.referrer || undefined,
    };

    sessionStorage.setItem(DTR_SESSION_KEY, JSON.stringify(nextSessionDtr));
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(mergedParams));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedParams));

    return mergedParams;
  } catch {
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
  } catch {
    // Ignore storage read restrictions
  }

  return captureTrackingParams();
}

/**
 * Session-scoped tracking params for Dynamic Text Replacement (DTR), tab switching,
 * and lens preselection. Captures fresh URL parameters immediately, then reads only
 * `DTR_SESSION_KEY` in `sessionStorage` so stale ad keywords in `localStorage` from
 * prior visits never leak into organic UI.
 */
export function getSessionTrackingParams(): TrackingParams {
  if (typeof window === 'undefined') return {};

  try {
    const cleanUrl = sanitizeBrowserUrl();
    const urlParams = cleanUrl
      ? cleanUrl.searchParams
      : new URLSearchParams(window.location.search);
    const hasFreshDtrParam = Boolean(
      urlParams.get('gclid') ||
      urlParams.get('gbraid') ||
      urlParams.get('wbraid') ||
      urlParams.get('utm_medium') ||
      urlParams.get('utm_source') ||
      urlParams.get('utm_campaign') ||
      urlParams.get('utm_term') ||
      urlParams.get('keyword') ||
      urlParams.get('loc') ||
      urlParams.get('loc_phys') ||
      urlParams.get('loc_int') ||
      urlParams.get('loc_physical_ms') ||
      urlParams.get('loc_interest_ms')
    );

    if (hasFreshDtrParam) {
      captureTrackingParams();
    }

    const dtrStored = sessionStorage.getItem(DTR_SESSION_KEY);
    if (dtrStored) {
      return JSON.parse(dtrStored);
    }
  } catch {
    // Ignore storage read restrictions
  }

  return {};
}

export function getOfficeCityFromPathname(pathname?: string | null): OfficeCity | null {
  if (!pathname) return null;
  const clean = pathname.toLowerCase();
  if (clean === '/denville-cataract-surgery' || clean.startsWith('/denville-cataract-surgery/')) {
    return 'Denville';
  }
  if (
    clean === '/livingston-cataract-surgery' ||
    clean.startsWith('/livingston-cataract-surgery/')
  ) {
    return 'Livingston';
  }
  if (clean === '/newark-cataract-surgery' || clean.startsWith('/newark-cataract-surgery/')) {
    return 'Newark';
  }
  return null;
}

export function getDefaultOfficeContextForCity(city: OfficeCity | null): OfficeContext {
  if (city === 'Denville') {
    return {
      city,
      phoneDisplay: '(973) 625-7970',
      phoneHref: 'tel:9736257970',
      conciergeLabel: 'Denville Office',
      heroLocationText: 'Denville & Morris County, NJ',
      isPaid: false,
    };
  }
  if (city === 'Newark') {
    return {
      city,
      phoneDisplay: '(973) 877-5534',
      phoneHref: 'tel:9738775534',
      conciergeLabel: 'Newark Office',
      heroLocationText: 'Newark & Essex County, NJ',
      isPaid: false,
    };
  }
  if (city === 'Livingston') {
    return {
      city,
      phoneDisplay: '(973) 322-0100',
      phoneHref: 'tel:9733220100',
      conciergeLabel: 'Livingston Office',
      heroLocationText: 'Livingston & Essex County, NJ',
      isPaid: false,
    };
  }
  return {
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Front Desk',
    heroLocationText: 'Livingston & Denville, NJ',
    isPaid: false,
  };
}

export function getOfficeContext(): OfficeContext {
  if (typeof window === 'undefined') {
    return getDefaultOfficeContextForCity(null);
  }

  captureTrackingParams();
  const sessionParams = getSessionTrackingParams();
  const explicitUrlLoc = normalizeOfficeLoc(new URLSearchParams(window.location.search).get('loc'));
  const routeCity = getOfficeCityFromPathname(window.location.pathname);
  const city =
    routeCity ??
    explicitUrlLoc ??
    sessionParams.loc ??
    resolveOfficeCityFromGeoId(sessionParams.loc_int) ??
    resolveOfficeCityFromGeoId(sessionParams.loc_phys) ??
    inferCityFromTerm((sessionParams.utm_term || '').toLowerCase()) ??
    null;
  let sessionIsPaid = false;
  try {
    const dtrStored = sessionStorage.getItem(DTR_SESSION_KEY);
    if (dtrStored) {
      const parsed = JSON.parse(dtrStored) as TrackingParams;
      sessionIsPaid = Boolean(parsed.is_paid);
    }
    if (!sessionIsPaid) {
      const urlParams = new URLSearchParams(window.location.search);
      const utmMedium = urlParams.get('utm_medium');
      sessionIsPaid = Boolean(
        urlParams.get('gclid') ||
        urlParams.get('gbraid') ||
        urlParams.get('wbraid') ||
        (utmMedium && /^(cpc|ppc|paid)$/i.test(utmMedium.trim()))
      );
    }
  } catch {
    // Ignore storage read restrictions
  }
  const isPaid = sessionIsPaid;

  const getForwardedOrOriginal = (original: string): { display: string; href: string } => {
    const rawDigits = original.replace(/\D/g, '');
    const stored = (
      window as Window & {
        __mec_forwarded_numbers?: Record<string, { formatted: string; mobile?: string }>;
      }
    ).__mec_forwarded_numbers?.[original];
    if (!stored?.formatted) {
      return { display: original, href: `tel:${rawDigits}` };
    }
    const dialTarget = (stored.mobile || stored.formatted).trim();
    const hasPlus = dialTarget.startsWith('+');
    const dialDigits = dialTarget.replace(/\D/g, '');
    return {
      display: stored.formatted,
      href: dialDigits ? `tel:${hasPlus ? `+${dialDigits}` : dialDigits}` : `tel:${rawDigits}`,
    };
  };

  if (city === 'Denville') {
    const phone = getForwardedOrOriginal('(973) 625-7970');
    return {
      city,
      phoneDisplay: phone.display,
      phoneHref: phone.href,
      conciergeLabel: 'Denville Office',
      heroLocationText: 'Denville & Morris County, NJ',
      isPaid,
    };
  }

  if (city === 'Newark') {
    const phone = getForwardedOrOriginal('(973) 877-5534');
    return {
      city,
      phoneDisplay: phone.display,
      phoneHref: phone.href,
      conciergeLabel: 'Newark Office',
      heroLocationText: 'Newark & Essex County, NJ',
      isPaid,
    };
  }

  if (city === 'Livingston') {
    const phone = getForwardedOrOriginal('(973) 322-0100');
    return {
      city,
      phoneDisplay: phone.display,
      phoneHref: phone.href,
      conciergeLabel: 'Livingston Office',
      heroLocationText: 'Livingston & Essex County, NJ',
      isPaid,
    };
  }

  const phone = getForwardedOrOriginal('(973) 322-0100');
  return {
    city: null,
    phoneDisplay: phone.display,
    phoneHref: phone.href,
    conciergeLabel: 'Front Desk',
    heroLocationText: 'Livingston & Denville, NJ',
    isPaid,
  };
}

function getObservedWeekdayDate(year: number, month: number, day: number): Date {
  const date = new Date(Date.UTC(year, month - 1, day));
  const dow = date.getUTCDay();
  if (dow === 6) {
    // Saturday -> observed Friday
    date.setUTCDate(date.getUTCDate() - 1);
  } else if (dow === 0) {
    // Sunday -> observed Monday
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return date;
}

/**
 * Returns the name of a major US office holiday if the given Eastern-time
 * calendar date (month 1–12, day 1–31) falls on the holiday or its observed weekday.
 */
export function getMajorHolidayName(year: number, month: number, day: number): string | null {
  const key = `${year}-${month}-${day}`;
  const dateKey = (d: Date) => `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`;

  const fixedHolidays: Array<{ month: number; day: number; name: string }> = [
    { month: 1, day: 1, name: "New Year's Day" },
    { month: 7, day: 4, name: 'Independence Day' },
    { month: 12, day: 25, name: 'Christmas Day' },
  ];

  // Check exact date and observed weekday (including Dec 31 observing next year's New Year's Day)
  for (const h of fixedHolidays) {
    if (month === h.month && day === h.day) {
      return h.name;
    }
    const checkYear = h.month === 1 && month === 12 ? year + 1 : year;
    if (key === dateKey(getObservedWeekdayDate(checkYear, h.month, h.day))) {
      return h.name;
    }
  }

  const dow = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

  // Memorial Day: last Monday of May
  if (month === 5 && dow === 1 && day >= 25) {
    return 'Memorial Day';
  }
  // Labor Day: first Monday of September
  if (month === 9 && dow === 1 && day <= 7) {
    return 'Labor Day';
  }
  // Thanksgiving Day: fourth Thursday of November
  if (month === 11 && dow === 4 && day >= 22 && day <= 28) {
    return 'Thanksgiving Day';
  }

  return null;
}

export function getNjOfficeStatus(now: Date = new Date()): NjOfficeStatus {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const year = Number(parts.find((p) => p.type === 'year')?.value ?? now.getFullYear());
    const month = Number(parts.find((p) => p.type === 'month')?.value ?? '1');
    const day = Number(parts.find((p) => p.type === 'day')?.value ?? '1');
    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMinutes = (hour === 24 ? 0 : hour) * 60 + minute;

    const holidayName = getMajorHolidayName(year, month, day);
    if (holidayName) {
      return {
        isOpen: false,
        isSameDayCallback: false,
        isHoliday: true,
        holidayName,
        badgeText: `Closed Today (${holidayName}) · Next-Business-Day Callback`,
        shortStatus: `Closed · ${holidayName}`,
      };
    }

    const isMonThu =
      weekday === 'Mon' || weekday === 'Tue' || weekday === 'Wed' || weekday === 'Thu';
    const isFri = weekday === 'Fri';
    const isWeekday = isMonThu || isFri;

    // Office & coordinator desk hours: Mon–Thu 9:00 AM – 5:00 PM ET, Fri 8:00 AM – 4:00 PM ET (closed major holidays)
    const openMinutes = isFri ? 8 * 60 : 9 * 60;
    const closeMinutes = isFri ? 16 * 60 : 17 * 60;
    const todayRange = isFri ? '8 AM–4 PM ET' : '9 AM–5 PM ET';
    const todayOpen = isFri ? '8 AM ET' : '9 AM ET';
    const nextOpen = weekday === 'Thu' && totalMinutes >= closeMinutes ? '8 AM ET' : '9 AM ET';

    const isOpen = isWeekday && totalMinutes >= openMinutes && totalMinutes < closeMinutes;
    const isSameDayCallback = isWeekday && totalMinutes < closeMinutes;

    let badgeText: string;
    let shortStatus: string;
    if (isOpen) {
      badgeText = `Coordinators On Desk · ${todayRange} (Same-Day Callback)`;
      shortStatus = `Calls Open · ${todayRange}`;
    } else if (isSameDayCallback) {
      badgeText = `Call Desk Opens ${todayOpen} · Same-Day Callback`;
      shortStatus = `Calls Open ${todayOpen} · Same-Day`;
    } else {
      badgeText = 'After Hours · Next-Business-Day Callback';
      shortStatus = `Calls Resume ${nextOpen}`;
    }

    return {
      isOpen,
      isSameDayCallback,
      isHoliday: false,
      badgeText,
      shortStatus,
    };
  } catch {
    return {
      isOpen: false,
      isSameDayCallback: false,
      isHoliday: false,
      badgeText: 'Same-Day Callback · Mon–Thu 9 AM–5 PM, Fri 8 AM–4 PM ET',
      shortStatus: 'Mon–Thu 9–5 · Fri 8–4 ET',
    };
  }
}

function inferCityFromTerm(term: string): OfficeCity | null {
  if (!term) return null;
  if (
    /\b(livingston|millburn|short hills|summit|west orange|maplewood|south orange|roseland|caldwell|verona|montclair|essex|east hanover|florham park|chatham|madison|pine brook)\b/.test(
      term
    )
  ) {
    return 'Livingston';
  }
  if (
    /\b(denville|morris|morristown|morris plains|randolph|rockaway|parsippany|mountain lakes|boonton|dover|whippany|cedar knolls|montville|roxbury|succasunna|wharton|mendham|chester|kinnelon|hanover)\b/.test(
      term
    )
  ) {
    return 'Denville';
  }
  if (/\bnewark\b/.test(term)) {
    return 'Newark';
  }
  return null;
}

export function getHeroMessageMatch(
  params: TrackingParams,
  office: OfficeContext,
  reviews?: { ratingFormatted: string; displayCount: string }
): HeroMessageMatch {
  const rawTerm = (params.utm_term || '').toLowerCase();
  const fallbackMeta = [params.utm_content, params.utm_campaign]
    .filter(Boolean)
    .join(' ')
    .replace(/[_-]+/g, ' ')
    .toLowerCase();
  const term = rawTerm.trim() ? rawTerm : fallbackMeta;
  const inferredCity = inferCityFromTerm(term) ?? inferCityFromTerm(fallbackMeta);
  const resolvedCity = office.city ?? inferredCity;
  const cityLabel = resolvedCity
    ? `${resolvedCity.toUpperCase()}, NJ`
    : 'LIVINGSTON & DENVILLE, NJ';

  const matchBucket = (candidate: string): HeroMessageMatch | null => {
    if (!candidate) return null;

    if (
      /\b(cost|price|pricing|financing|carecredit|medicare|insurance|afford|payment)\b/.test(
        candidate
      )
    ) {
      return {
        intentTag: 'cost',
        badgeText: `MEDICARE & UPFRONT PRICING · ${cityLabel}`,
        heroTitleLine1: 'Medicare Covers Core Surgery.',
        heroTitleLine2: 'Written Cost Summary Upfront.',
        contextCallout:
          'Medicare Part B covers standard cataract surgery; optional premium IOL upgrades include written upfront pricing and 24-mo 0% APR financing from ~$171/mo.',
      };
    }

    if (/\b(astigmatism|toric)\b/.test(candidate)) {
      return {
        intentTag: 'astigmatism',
        badgeText: `TORIC IOL CORRECTION · ${cityLabel}`,
        heroTitleLine1: 'Correct Astigmatism Once.',
        heroTitleLine2: '$0 Toric Upgrade on Premium IOLs.',
        contextCallout:
          'LENSAR ALLY® 3D laser precision paired with Toric Vivity®, PanOptix® Pro, and PureSee™ lenses to correct astigmatism in one procedure.',
      };
    }

    if (/\bvivity\b/.test(candidate)) {
      return {
        intentTag: 'vivity',
        badgeText: `ALCON VIVITY® EDOF IOL · ${cityLabel}`,
        heroTitleLine1: 'Vivity® Extended-Depth Vision.',
        heroTitleLine2: 'Minimal Glare. Clear Day & Night.',
        contextCallout:
          'Non-diffractive X-WAVE™ optics deliver continuous distance and intermediate vision with minimal glare risk for night driving.',
      };
    }

    if (/\bpanoptix\b/.test(candidate)) {
      return {
        intentTag: 'panoptix',
        badgeText: `PANOPTIX® PRO TRIFOCAL · ${cityLabel}`,
        heroTitleLine1: 'PanOptix® Pro Trifocal Clarity.',
        heroTitleLine2: 'Distance, Screen & Reading Range.',
        contextCallout:
          'Designed for patients seeking the broadest glasses-free range—driving, dashboards, computers, and close-up reading—with 3D laser precision.',
      };
    }

    if (/\bpuresee\b/.test(candidate)) {
      return {
        intentTag: 'puresee',
        badgeText: `TECNIS PURESEE™ EDOF · ${cityLabel}`,
        heroTitleLine1: 'PureSee™ Refractive EDOF.',
        heroTitleLine2: 'Natural Contrast, Minimal Glare.',
        contextCallout:
          'A purely refractive extended-depth lens engineered for smooth distance-to-intermediate clarity and monofocal-like night clarity.',
      };
    }

    if (
      /\b(multifocal|trifocal|edof|presbyopia|reading glasses|no glasses|glasses free|premium lens|premium iol|iol)\b/.test(
        candidate
      )
    ) {
      return {
        intentTag: 'multifocal',
        badgeText: `PREMIUM MULTIFOCAL & EDOF IOLS · ${cityLabel}`,
        heroTitleLine1: 'Compare Premium Cataract Lenses.',
        heroTitleLine2: 'Vivity®, PanOptix® Pro & PureSee™.',
        contextCallout:
          'Compare FDA-approved multifocal and EDOF lenses 1-on-1 with Dr. Marano or Dr. Raouf. LENSAR ALLY® 3D laser and Toric astigmatism correction included at $0 extra.',
      };
    }

    if (
      /\b(cloudy|blurry|glare|halos|night driving|cataract symptoms|hazy|foggy)\b/.test(candidate)
    ) {
      return {
        intentTag: 'symptoms',
        badgeText: `NIGHT CLARITY & CATARACT CARE · ${cityLabel}`,
        heroTitleLine1: 'Clear Cloudy Vision & Glare.',
        heroTitleLine2: '10-Minute Blade-Free Laser Surgery.',
        contextCallout:
          'Gentle numbing-drop outpatient cataract surgery with minimal-glare EDOF and trifocal lenses tailored to your eyes. Medicare covers core care.',
      };
    }

    if (/\b(laser|bladeless|femto|lensar|robotic)\b/.test(candidate)) {
      return {
        intentTag: 'laser',
        badgeText: `LENSAR ALLY® 3D LASER · ${cityLabel}`,
        heroTitleLine1: 'Blade-Free Laser Precision.',
        heroTitleLine2: 'A Lifetime of Clear Vision.',
        contextCallout:
          'Sub-micron 3D iris-registration laser precision for gentler cataract removal and exact premium lens alignment.',
      };
    }

    if (/\b(marano|raouf|ophthalmologist|cataract surgeon|best cataract)\b/.test(candidate)) {
      return {
        intentTag: 'surgeon',
        badgeText: `15X NJ TOP DOC SURGEONS · ${cityLabel}`,
        heroTitleLine1: 'Matthew Marano Jr., MD',
        heroTitleLine2: '& Sherief Raouf, MD.',
        contextCallout: `${reviews?.ratingFormatted ?? '4.9'}-star rated (${reviews?.displayCount ?? '750+'} Google reviews) with 40,000+ NJ procedures. Unhurried 1-on-1 consultations, Medicare-covered core surgery, and written upfront pricing.`,
      };
    }

    return null;
  };

  const matched =
    matchBucket(rawTerm) ?? (rawTerm.trim() && fallbackMeta ? matchBucket(fallbackMeta) : null);
  if (matched) return matched;

  // Always honor an explicit/selected office city before falling back to keyword city intent
  if (resolvedCity === 'Livingston') {
    return {
      intentTag: 'livingston',
      badgeText: 'LASER CATARACT SURGERY · LIVINGSTON, NJ',
      heroTitleLine1: 'Cataract Surgery in Livingston.',
      heroTitleLine2: 'A Lifetime of Clear Vision.',
    };
  }

  if (resolvedCity === 'Denville') {
    return {
      intentTag: 'denville',
      badgeText: 'LASER CATARACT SURGERY · DENVILLE, NJ',
      heroTitleLine1: 'Cataract Surgery in Denville.',
      heroTitleLine2: 'A Lifetime of Clear Vision.',
    };
  }

  if (resolvedCity === 'Newark') {
    return {
      intentTag: 'newark',
      badgeText: 'LASER CATARACT SURGERY · NEWARK, NJ',
      heroTitleLine1: 'Cataract Surgery in Newark.',
      heroTitleLine2: 'A Lifetime of Clear Vision.',
    };
  }

  return {
    intentTag: 'default',
    badgeText: `LASER CATARACT SURGERY · ${cityLabel}`,
  };
}
