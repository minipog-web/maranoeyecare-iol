'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import { CONSULT_MODAL_EVENT, type OpenConsultModalOptions } from '@/lib/consult-modal';
import { getOfficeCityFromPathname } from '@/lib/tracking-params';

const HeroConsultationForm = dynamic(() => import('@/app/components/HeroConsultationForm'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[360px] flex flex-col items-center justify-center text-center py-10">
      <div className="w-9 h-9 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-3" />
      <p className="text-sm font-medium text-slate-200">Loading consultation form…</p>
    </div>
  ),
});

export default function ConsultSlideOver() {
  const pathname = usePathname();
  const routeCity = getOfficeCityFromPathname(pathname);
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [openCount, setOpenCount] = useState(0);
  const [modalOptions, setModalOptions] = useState<OpenConsultModalOptions>({});
  const triggerElRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousOverflowRef = useRef<string>('');
  const wasOpenRef = useRef(false);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Listen for global slide-over open events
  useEffect(() => {
    const handleOpen = (e: Event) => {
      const options = (e as CustomEvent<OpenConsultModalOptions>).detail || {};
      if (typeof document !== 'undefined' && document.activeElement instanceof HTMLElement) {
        triggerElRef.current = document.activeElement;
      }
      setModalOptions(options);
      setOpenCount((count) => count + 1);
      setIsOpen(true);
      trackEvent({
        action: 'consult_modal_open',
        category: 'Conversion',
        label: options.source || 'Slide-Over CTA',
      });
    };

    window.addEventListener(CONSULT_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(CONSULT_MODAL_EVENT, handleOpen);
  }, []);

  // Close drawer automatically on route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Mount/unmount lifecycle so closed backdrop/drawer never stay in the compositor layer
  useEffect(() => {
    let raf1 = 0;
    let raf2 = 0;
    let unmountTimer: number | null = null;

    if (isOpen) {
      setIsMounted(true);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setIsVisible(true);
        });
      });
    } else {
      setIsVisible(false);
      unmountTimer = window.setTimeout(() => {
        setIsMounted(false);
      }, 320);
    }

    return () => {
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (unmountTimer !== null) window.clearTimeout(unmountTimer);
    };
  }, [isOpen]);

  // Body scroll lock, Escape handling, and focus management
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        const trigger = triggerElRef.current;
        triggerElRef.current = null;
        if (trigger && typeof trigger.focus === 'function' && document.contains(trigger)) {
          requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
        }
      }
      return;
    }

    wasOpenRef.current = true;
    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      const nameInput = document.getElementById('slideover-fullName') as HTMLInputElement | null;
      if (nameInput) {
        nameInput.focus({ preventScroll: true });
      } else {
        closeButtonRef.current?.focus({ preventScroll: true });
      }
    }, 60);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflowRef.current;
    };
  }, [isOpen, closeModal]);

  if (!isMounted) return null;

  return (
    <div
      className={`fixed inset-0 z-[60] print:hidden ${isVisible ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!isVisible}
    >
      {/* Backdrop */}
      <div
        onClick={closeModal}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/80 md:backdrop-blur-sm transition-opacity duration-200 motion-reduce:transition-none ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Right-Anchored Slide-Over Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={modalOptions.heading || 'Book Your 1-on-1 MD Consultation'}
        className={`fixed inset-y-0 right-0 flex flex-col w-full max-w-md bg-gradient-to-b from-[#0f1320] via-[#0b0e17] to-[#080a11] border-l border-primary/35 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-y-auto overscroll-contain transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none safe-area-pt safe-area-pb ${
          isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
        }`}
      >
        {/* Top Specular Catchlight */}
        <div
          className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/75 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Drawer Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-3.5 bg-[#0f1320]/90 md:backdrop-blur-md border-b border-white/[0.08]">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#F6E6C4]">
            <span
              className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(197,160,89,0.9)] shrink-0"
              aria-hidden="true"
            />
            <span>1-on-1 Surgeon Consult</span>
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            aria-label="Close consultation request drawer"
            tabIndex={isOpen ? 0 : -1}
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 rounded-full text-slate-200 hover:text-white hover:bg-white/10 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <Icon name="XMarkIcon" size={22} />
          </button>
        </div>

        {/* Drawer Body: Compact 3-Field Callback Form */}
        <div className="flex-1 px-5 py-5 sm:px-6 sm:py-6">
          <HeroConsultationForm
            key={openCount}
            embedded
            inModal
            idPrefix="slideover"
            defaultCity={routeCity ?? undefined}
            externalLensKey={modalOptions.lensKey ?? null}
            externalQuizNote={modalOptions.quizNote ?? ''}
            matchedAnswers={modalOptions.matchedAnswers ?? []}
            onClearLens={() =>
              setModalOptions((prev) => ({
                ...prev,
                lensKey: null,
                quizNote: '',
                matchedAnswers: [],
                heading: undefined,
                submitLabel: undefined,
              }))
            }
            heading={modalOptions.heading || 'Book Your 1-on-1 MD Consultation'}
            subheading={
              modalOptions.subheading ||
              'Unhurried exam with Dr. Marano or Dr. Raouf · Written cost summary upfront'
            }
            submitLabel={modalOptions.submitLabel || 'Book My 1-on-1 MD Consult'}
            sourceTag={`Slide-Over Modal: ${modalOptions.source || 'CTA'}`}
          />
        </div>

        {/* Subtle Surgeon Trust Footer (No duplicate phone link) */}
        <div className="mt-auto px-5 py-4 sm:px-6 border-t border-white/[0.08] bg-[#080a12]/80">
          <p className="text-xs font-semibold text-white">
            Matthew Marano Jr., MD &amp; Sherief Raouf, MD
          </p>
          <p className="text-xs text-slate-300 mt-0.5">40,000+ NJ Surgeries · Medicare Accepted</p>
        </div>
      </div>
    </div>
  );
}
