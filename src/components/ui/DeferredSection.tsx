'use client';

import React, { useEffect, useRef, useState } from 'react';

interface DeferredSectionProps {
  id?: string;
  minHeightClass?: string;
  rootMargin?: string;
  hashTriggers?: string[];
  placeholder: React.ReactNode;
  children: React.ReactNode;
}

/**
 * Mounts heavy, interactive, below-the-fold client sections only when the user
 * approaches them (IntersectionObserver), navigates to a matching #hash anchor,
 * or triggers an idle background warm-up. Preserves accessible static SSR HTML
 * and reserved height so CLS stays 0 and SEO content remains readable.
 */
const EMPTY_TRIGGERS: string[] = [];

export default function DeferredSection({
  id,
  minHeightClass = '',
  rootMargin = '600px 0px',
  hashTriggers = EMPTY_TRIGGERS,
  placeholder,
  children,
}: DeferredSectionProps) {
  const [mounted, setMounted] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mounted) return;

    const matchHash = () => {
      const h = window.location.hash.replace(/^#/, '');
      if (!h) return false;
      return h === id || hashTriggers.includes(h);
    };

    if (matchHash()) {
      setMounted(true);
      return;
    }

    const onHashOrLazy = (e: Event) => {
      if (e.type === 'activate-lazy-target') {
        const detail = (e as CustomEvent).detail as string | undefined;
        if (detail && (detail === id || hashTriggers.includes(detail))) {
          setMounted(true);
        }
        return;
      }
      if (matchHash()) setMounted(true);
    };

    window.addEventListener('hashchange', onHashOrLazy);
    window.addEventListener('activate-lazy-target', onHashOrLazy);

    let observer: IntersectionObserver | null = null;
    const el = hostRef.current;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setMounted(true);
            observer?.disconnect();
          }
        },
        { rootMargin, threshold: 0.01 }
      );
      observer.observe(el);
    } else {
      setMounted(true);
    }

    return () => {
      observer?.disconnect();
      window.removeEventListener('hashchange', onHashOrLazy);
      window.removeEventListener('activate-lazy-target', onHashOrLazy);
    };
  }, [mounted, id, hashTriggers, rootMargin]);

  return (
    <div ref={hostRef} className={minHeightClass || undefined}>
      {mounted ? children : placeholder}
    </div>
  );
}
