import React from 'react';

// WeakMap to track RAF handles and cached bounding rects per DOM element
const rafMap = new WeakMap<HTMLElement, number>();
const rectCache = new WeakMap<HTMLElement, { left: number; top: number; ts: number }>();

let mediaListenersInitialized = false;
let cachedReducedMotion = false;
let cachedNoHover = false;
let rectEpoch = 0;
let lastScrollTs = 0;
let rectInvalidationBound = false;

function ensureRectInvalidation() {
  if (rectInvalidationBound || typeof window === 'undefined') return;
  rectInvalidationBound = true;
  const bump = () => {
    rectEpoch++;
    lastScrollTs = performance.now();
  };
  window.addEventListener('scroll', bump, { passive: true });
  window.addEventListener('resize', bump, { passive: true });
}

function shouldSkipSpotlight(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }

  if (!mediaListenersInitialized) {
    mediaListenersInitialized = true;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: none)');
    cachedReducedMotion = motionQuery.matches;
    cachedNoHover = hoverQuery.matches;

    motionQuery.addEventListener?.('change', (ev) => {
      cachedReducedMotion = ev.matches;
    });
    hoverQuery.addEventListener?.('change', (ev) => {
      cachedNoHover = ev.matches;
    });
  }

  return cachedReducedMotion || cachedNoHover;
}

/**
 * Updates CSS custom properties `--mouse-x` and `--mouse-y` on an element
 * for interactive card spotlight/glow effects, using cached bounding rects
 * and requestAnimationFrame to eliminate per-frame layout thrashing.
 */
export function handleSpotlightMouseMove(e: React.MouseEvent<HTMLElement>) {
  if (shouldSkipSpotlight()) {
    return;
  }

  ensureRectInvalidation();
  if (performance.now() - lastScrollTs < 150) {
    return;
  }
  const target = e.currentTarget;
  const clientX = e.clientX;
  const clientY = e.clientY;

  const existingRaf = rafMap.get(target);
  if (existingRaf) {
    cancelAnimationFrame(existingRaf);
  }

  const rafId = requestAnimationFrame(() => {
    let cached = rectCache.get(target);
    if (!cached || cached.ts !== rectEpoch) {
      const rect = target.getBoundingClientRect();
      cached = { left: rect.left, top: rect.top, ts: rectEpoch };
      rectCache.set(target, cached);
    }
    const x = clientX - cached.left;
    const y = clientY - cached.top;
    target.style.setProperty('--mouse-x', `${x}px`);
    target.style.setProperty('--mouse-y', `${y}px`);
    rafMap.delete(target);
  });

  rafMap.set(target, rafId);
}

const FOOTNOTE_PATTERN = /([ \t]*\[\d+(?:,\s*\d+)*\])/;
const FOOTNOTE_TEST_PATTERN = /\[\d+(?:,\s*\d+)*\]/;

/**
 * Strips inline bracketed citation markers (e.g., " [1]", " [2, 3]") from plain text
 * for clean JSON-LD structured data and screen-reader/analytics strings.
 */
export function stripFootnoteMarkers(text: string): string {
  return text.replace(/[ \t]*\[\d+(?:,\s*\d+)*\]/g, '');
}

/**
 * Parses and renders text containing footnote references like "[1]" or "[1, 5]"
 * into zero-layout-shift inline citation labels.
 *
 * - RSC-safe: emits pure declarative `<a href="#footnote-N" data-footnote-ref="N">`
 *   without inline JS closures (smooth scroll + highlight handled by `HashScrollHandler`).
 * - Zero layout shift: `sup.inline-citation` uses `line-height: 0; vertical-align: baseline`
 *   and absorbs the preceding space into `padding-left` so `[n]` never expands line-box
 *   height or wraps onto an orphan line.
 * - Flex-safe: wraps multi-node output in `<span className="inline">` so flex/inline-flex
 *   containers never split text and citation into separate flex items.
 * - Pass `{ withoutLink: true }` when rendering inside `<button>` or `<a>`/`<Link>`.
 */
export function renderFootnoteText(
  text: string,
  options?: { withoutLink?: boolean }
): React.ReactNode {
  if (!FOOTNOTE_TEST_PATTERN.test(text)) {
    return text;
  }

  const parts = text.split(FOOTNOTE_PATTERN);
  const nodes = parts.map((part, idx) => {
    if (!part) return null;
    const match = part.match(/^[ \t]*\[([\d,\s]+)\]$/);
    if (match) {
      const nums = match[1].split(',').map((n) => n.trim());
      const hasLeadingSpace = /^[ \t]+/.test(part) || idx > 0;
      const supClass = hasLeadingSpace
        ? 'inline-citation'
        : 'inline-citation inline-citation-flush';

      if (options?.withoutLink) {
        return (
          <sup key={idx} className={supClass} aria-label={`Citation reference ${nums.join(', ')}`}>
            [{nums.join(',')}]
          </sup>
        );
      }

      return (
        <sup key={idx} className={supClass}>
          [
          {nums.map((num, i) => (
            <React.Fragment key={num}>
              {i > 0 && ','}
              <a
                href={`#footnote-${num}`}
                data-footnote-ref={num}
                aria-label={`View clinical source ${num} in footer`}
              >
                {num}
              </a>
            </React.Fragment>
          ))}
          ]
        </sup>
      );
    }
    return part;
  });

  return <span className="inline">{nodes}</span>;
}

/**
 * Returns the ID of the bottom-of-page booking section (`bottom-booking` on the
 * homepage, falling back to `booking` or `consultation` on subpages).
 */
export function getBottomBookingTargetId(): string {
  if (typeof document !== 'undefined') {
    if (document.getElementById('bottom-booking')) return 'bottom-booking';
    if (document.getElementById('booking')) return 'booking';
    if (document.getElementById('consultation')) return 'consultation';
  }
  return 'bottom-booking';
}

const LAZY_SIMULATOR_TARGETS = new Set([
  'lenses',
  'iol-simulator',
  'vision-simulator',
  'cataract-3d-simulator',
]);

/**
 * Resolves a target ID or hash to the authoritative DOM element on the current page,
 * handling cross-page aliases and dynamic/lazy section fallbacks.
 */
export function resolveScrollTarget(targetId: string): HTMLElement | null {
  if (typeof document === 'undefined') return null;

  const cleanId = targetId.replace(/^#/, '');
  if (!cleanId) return null;

  if (cleanId === 'faqs') {
    return document.getElementById('faq') || document.getElementById('faqs');
  }

  if (cleanId === 'insurance-investment') {
    return document.getElementById('financing') || document.getElementById('insurance-investment');
  }

  if (cleanId === 'hero-quiz' || cleanId === 'lens-quiz') {
    const bookingEl = document.getElementById('booking');
    if (bookingEl?.closest('#hero-quiz')) return bookingEl;
    return document.getElementById('hero-quiz') || document.getElementById('lens-quiz');
  }

  if (cleanId === 'bottom-booking') {
    if (typeof window !== 'undefined' && window.location.pathname === '/') {
      return document.getElementById('bottom-booking');
    }
    return (
      document.getElementById('bottom-booking') ||
      document.getElementById('booking') ||
      document.getElementById('consultation')
    );
  }

  if (cleanId === 'booking') {
    return document.getElementById('booking') || document.getElementById('consultation');
  }

  if (cleanId === 'lenses' || cleanId === 'iol-simulator' || cleanId === 'vision-simulator') {
    return document.getElementById(cleanId) || document.getElementById('vision');
  }

  return document.getElementById(cleanId);
}

/**
 * Returns `'auto'` when the user prefers reduced motion, otherwise `'smooth'`.
 */
export function getPreferredScrollBehavior(): ScrollBehavior {
  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export function handleHorizontalTabKeyDown(
  e: React.KeyboardEvent,
  currentIndex: number,
  count: number,
  onSelect: (nextIndex: number) => void,
  getTabId: (index: number) => string
) {
  if (count <= 0) return;
  let nextIndex: number | null = null;
  if (e.key === 'ArrowRight') {
    nextIndex = (currentIndex + 1) % count;
  } else if (e.key === 'ArrowLeft') {
    nextIndex = (currentIndex - 1 + count) % count;
  } else if (e.key === 'Home') {
    nextIndex = 0;
  } else if (e.key === 'End') {
    nextIndex = count - 1;
  }
  if (nextIndex === null) return;
  e.preventDefault();
  onSelect(nextIndex);
  requestAnimationFrame(() => {
    document.getElementById(getTabId(nextIndex))?.focus({ preventScroll: true });
  });
}

let cancelActiveScroll: (() => void) | null = null;
let footnoteHighlightTimer: number | null = null;

/**
 * Smoothly scrolls to an element by ID with exact viewport framing:
 * - Cancels any prior in-flight scroll correction loop
 * - Unlocks `content-visibility: auto` sections during measurement
 * - Measures persistent `[data-header-bar]` height so open mobile menus do not skew offset
 * - Strips excessive section top padding to prevent previous-section bleed
 */
export function smoothScrollToElement(targetId: string, customOffset?: number) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const cleanId = targetId.replace(/^#/, '');
  if (!cleanId) return;

  if (cancelActiveScroll) {
    cancelActiveScroll();
    cancelActiveScroll = null;
  }

  const triggersTabSwitch =
    cleanId === 'booking' || cleanId === 'hero-quiz' || cleanId === 'lens-quiz';
  const triggersLazyMount = LAZY_SIMULATOR_TARGETS.has(cleanId);
  const triggersFootnoteExpand = cleanId.startsWith('footnote-');

  if (cleanId === 'booking') {
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: 'booking' }));
  } else if (cleanId === 'hero-quiz' || cleanId === 'lens-quiz') {
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: 'quiz' }));
  }

  if (triggersLazyMount) {
    window.dispatchEvent(new CustomEvent('activate-lazy-target', { detail: cleanId }));
  }

  if (triggersFootnoteExpand) {
    window.dispatchEvent(new CustomEvent('open-clinical-references', { detail: cleanId }));
  }

  document.documentElement.classList.add('force-scroll-layout');

  const initialTarget = resolveScrollTarget(cleanId);
  if (!initialTarget) {
    document.documentElement.classList.remove('force-scroll-layout');
    return;
  }

  if (cleanId.startsWith('footnote-')) {
    if (footnoteHighlightTimer !== null) {
      window.clearTimeout(footnoteHighlightTimer);
      footnoteHighlightTimer = null;
    }
    document.querySelectorAll('[data-footnote-active]').forEach((node) => {
      node.removeAttribute('data-footnote-active');
    });
    initialTarget.setAttribute('data-footnote-active', 'true');
    footnoteHighlightTimer = window.setTimeout(() => {
      initialTarget.removeAttribute('data-footnote-active');
      footnoteHighlightTimer = null;
    }, 4500);
  }

  const computeTargetScrollTop = (): number => {
    const el = resolveScrollTarget(cleanId) || initialTarget;
    const header =
      document.querySelector<HTMLElement>('[data-header-bar]') ||
      document.querySelector<HTMLElement>('header');
    const headerHeight = header ? header.getBoundingClientRect().height : 80;

    if (
      customOffset === undefined &&
      window.innerWidth >= 1024 &&
      (cleanId === 'booking' || cleanId === 'hero-quiz' || cleanId === 'lens-quiz') &&
      el.closest('#hero-quiz')
    ) {
      const rect = el.getBoundingClientRect();
      const elBottomAtZero = rect.top + window.scrollY + rect.height;
      if (elBottomAtZero <= window.innerHeight - 16) {
        return 0;
      }
    }

    let rawTop: number;
    if (el.tagName === 'SECTION' || el.id === 'consultation') {
      const sectionEl =
        el.tagName === 'SECTION' ? el : (el.querySelector('section') as HTMLElement | null) || el;
      const paddingTop = parseFloat(window.getComputedStyle(sectionEl).paddingTop) || 0;
      const breathingRoom = window.innerWidth < 640 ? 24 : 32;
      const offset =
        customOffset !== undefined
          ? customOffset
          : paddingTop >= breathingRoom
            ? headerHeight - (paddingTop - breathingRoom)
            : headerHeight + breathingRoom;
      rawTop = sectionEl.getBoundingClientRect().top + window.scrollY - offset;
    } else {
      const offset =
        customOffset !== undefined
          ? customOffset
          : headerHeight + (window.innerWidth < 640 ? 16 : 24);
      rawTop = el.getBoundingClientRect().top + window.scrollY - offset;
    }

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    return Math.min(maxScroll, Math.max(0, Math.round(rawTop)));
  };

  const behavior = getPreferredScrollBehavior();

  const scrollToTarget = () => {
    window.scrollTo({
      top: computeTargetScrollTop(),
      behavior,
    });
  };

  let cancelled = false;
  let initialRafId: number | null = null;
  const timerIds: number[] = [];

  const cleanupListeners = () => {
    window.removeEventListener('wheel', onUserInterrupt);
    window.removeEventListener('touchmove', onUserInterrupt);
    window.removeEventListener('keydown', onUserInterrupt);
  };

  const cancel = () => {
    if (cancelled) return;
    cancelled = true;
    if (initialRafId !== null) {
      cancelAnimationFrame(initialRafId);
      initialRafId = null;
    }
    timerIds.forEach((id) => window.clearTimeout(id));
    cleanupListeners();
    document.documentElement.classList.remove('force-scroll-layout');
  };

  const onUserInterrupt = () => {
    cancel();
  };

  cancelActiveScroll = cancel;

  window.addEventListener('wheel', onUserInterrupt, { once: true, passive: true });
  window.addEventListener('touchmove', onUserInterrupt, { once: true, passive: true });
  window.addEventListener('keydown', onUserInterrupt, { once: true, passive: true });

  if (triggersTabSwitch || triggersLazyMount || triggersFootnoteExpand) {
    initialRafId = requestAnimationFrame(() => {
      initialRafId = null;
      if (!cancelled) {
        scrollToTarget();
      }
    });
  } else {
    scrollToTarget();
  }

  // Re-align when switching hero tabs, activating a lazy-loaded simulator, or expanding footer references
  if (triggersTabSwitch || triggersLazyMount || triggersFootnoteExpand) {
    const id = window.setTimeout(() => {
      if (cancelled) return;
      const targetTop = computeTargetScrollTop();
      if (Math.abs(window.scrollY - targetTop) > 6) {
        window.scrollTo({
          top: targetTop,
          behavior,
        });
      }
    }, 380);
    timerIds.push(id);
  }

  const cleanupId = window.setTimeout(() => {
    cleanupListeners();
    document.documentElement.classList.remove('force-scroll-layout');
    if (cancelActiveScroll === cancel) {
      cancelActiveScroll = null;
    }
  }, 1200);
  timerIds.push(cleanupId);
}
