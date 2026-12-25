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
const SINGLETON_TRACKING_PARAM_RE = /^(gclid|gbraid|wbraid|utm_[a-z_]+|keyword)$/i;

function normalizeOfficeLoc(rawLoc: string | null): OfficeCity | undefined {
  if (!rawLoc) return undefined;
  const val = rawLoc.toLowerCase();
  if (/denville|morris|rockaway|mountain|randolph/.test(val)) return 'Denville';
  if (/livingston|short|millburn|summit|essex/.test(val)) return 'Livingston';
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
      urlParams.get('utm_term') || urlParams.get('keyword') || urlParams.get('loc')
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
    heroLocationText: 'Livingston, Denville & Newark, NJ',
    isPaid: false,
  };
}

export function getOfficeContext(): OfficeContext {
  if (typeof window === 'undefined') {
    return getDefaultOfficeContextForCity(null);
  }

  const params = captureTrackingParams();
  const routeCity = getOfficeCityFromPathname(window.location.pathname);
  const city = routeCity ?? params.loc ?? null;
  const isPaid = Boolean(params.is_paid);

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
    heroLocationText: 'Livingston, Denville & Newark, NJ',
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
      badgeText = 'After Hours · Next-Morning Callback (Mon–Thu 9–5, Fri 8–4 ET)';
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
  if (/\b(livingston|millburn|short hills|summit|west orange|essex)\b/.test(term)) {
    return 'Livingston';
  }
  if (/\b(denville|morris|morristown|randolph|rockaway|parsippany)\b/.test(term)) {
    return 'Denville';
  }
  if (/\bnewark\b/.test(term)) {
    return 'Newark';
  }
  return null;
}

export function getHeroMessageMatch(
  params: TrackingParams,
  office: OfficeContext
): HeroMessageMatch {
  const term = (params.utm_term || '').toLowerCase();
  const inferredCity = inferCityFromTerm(term);
  const resolvedCity = office.city ?? inferredCity;
  const isPaid = Boolean(params.is_paid || office.isPaid);
  const cityLabel = resolvedCity
    ? `${resolvedCity.toUpperCase()}, NJ`
    : isPaid
      ? 'LIVINGSTON & DENVILLE, NJ'
      : 'LIVINGSTON, DENVILLE & NEWARK, NJ';

  if (
    /\b(cost|price|pricing|financing|carecredit|medicare|insurance|afford|payment)\b/.test(term)
  ) {
    return {
      intentTag: 'cost',
      badgeText: `MEDICARE & UPFRONT PRICING · ${cityLabel}`,
      heroTitleLine1: 'Medicare Covers Core Surgery.',
      heroTitleLine2: 'Written Cost Summary Upfront.',
      contextCallout:
        'Medicare Part B covers standard cataract surgery; optional premium IOL upgrades include written upfront pricing and 24-mo 0% APR financing from $170/mo.',
    };
  }

  if (/\b(astigmatism|toric)\b/.test(term)) {
    return {
      intentTag: 'astigmatism',
      badgeText: `TORIC IOL CORRECTION · ${cityLabel}`,
      heroTitleLine1: 'Correct Astigmatism Once.',
      heroTitleLine2: '$0 Toric Upgrade on Premium IOLs.',
      contextCallout:
        'LENSAR ALLY® 3D laser precision paired with Toric Vivity®, PanOptix® Pro, and PureSee™ lenses to correct astigmatism in one procedure.',
    };
  }

  if (/\bvivity\b/.test(term)) {
    return {
      intentTag: 'vivity',
      badgeText: `ALCON VIVITY® EDOF IOL · ${cityLabel}`,
      heroTitleLine1: 'Vivity® Extended-Depth Vision.',
      heroTitleLine2: 'Minimal Glare. Clear Day & Night.',
      contextCallout:
        'Non-diffractive X-WAVE™ optics deliver continuous distance and intermediate vision with minimal glare risk for night driving.',
    };
  }

  if (/\bpanoptix\b/.test(term)) {
    return {
      intentTag: 'panoptix',
      badgeText: `PANOPTIX® PRO TRIFOCAL · ${cityLabel}`,
      heroTitleLine1: 'PanOptix® Pro Trifocal Clarity.',
      heroTitleLine2: 'Distance, Screen & Reading Range.',
      contextCallout:
        'Designed for patients seeking the broadest glasses-free range—driving, dashboards, computers, and close-up reading—with 3D laser precision.',
    };
  }

  if (/\bpuresee\b/.test(term)) {
    return {
      intentTag: 'puresee',
      badgeText: `TECNIS PURESEE™ EDOF · ${cityLabel}`,
      heroTitleLine1: 'PureSee™ Refractive EDOF.',
      heroTitleLine2: 'Natural Contrast, Minimal Glare.',
      contextCallout:
        'A purely refractive extended-depth lens engineered for smooth distance-to-intermediate clarity and monofocal-like night clarity.',
    };
  }

  if (/\b(laser|bladeless|femto|lensar|robotic)\b/.test(term)) {
    return {
      intentTag: 'laser',
      badgeText: `LENSAR ALLY® 3D LASER · ${cityLabel}`,
      heroTitleLine1: 'Blade-Free Laser Precision.',
      heroTitleLine2: 'A Lifetime of Clear Vision.',
      contextCallout:
        'Sub-micron 3D iris-registration laser precision for gentler cataract removal and exact premium lens alignment.',
    };
  }

  if (/\b(marano|raouf|ophthalmologist|cataract surgeon|best cataract)\b/.test(term)) {
    return {
      intentTag: 'surgeon',
      badgeText: `15X NJ TOP DOC SURGEONS · ${cityLabel}`,
      heroTitleLine1: 'Matthew Marano Jr., MD',
      heroTitleLine2: '& Sherief Raouf, MD.',
      contextCallout:
        '4.9-star rated (700+ reviews) with 40,000+ NJ procedures. Unhurried 1-on-1 consultations, Medicare-covered core surgery, and written upfront pricing.',
    };
  }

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
