import React from 'react';
import FooterClinicalReferences from '@/components/FooterClinicalReferences';
import FooterTopBar from '@/components/FooterTopBar';

export default function Footer() {
  return (
    <footer className="relative overflow-x-clip bg-gradient-to-b from-[#080b13] to-[#04060a] border-t border-primary/25 pt-12 pb-28 md:pb-16 content-auto">
      {/* Subtle Top Champagne-Gold Specular Hairline & Ambient Crown */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/65 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[140px] opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(197,160,89,0.45), transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <FooterTopBar />

        {/* Verified 3-Office NJ NAP Strip */}
        <div className="my-5 py-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-200">
          <div className="rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01] border border-white/[0.08] hover:border-primary/35 p-4 sm:p-5 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-1">
              Essex County
            </p>
            <p className="font-bold text-white">Livingston Office</p>
            <p className="text-slate-300 mt-0.5">200 South Orange Ave, Suite 209</p>
            <p className="text-slate-300">Livingston, NJ 07039</p>
            <a
              href="tel:9733220100"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 322-0100
            </a>
          </div>
          <div className="rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01] border border-white/[0.08] hover:border-primary/35 p-4 sm:p-5 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-1">
              Morris County
            </p>
            <p className="font-bold text-white">Denville Office</p>
            <p className="text-slate-300 mt-0.5">16 Pocono Rd, Suite 301</p>
            <p className="text-slate-300">Denville, NJ 07834</p>
            <a
              href="tel:9736257970"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 625-7970
            </a>
          </div>
          <div className="rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01] border border-white/[0.08] hover:border-primary/35 p-4 sm:p-5 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-1">
              Essex County
            </p>
            <p className="font-bold text-white">Newark Office</p>
            <p className="text-slate-300 mt-0.5">306 Martin L. King Blvd</p>
            <p className="text-slate-300">Newark, NJ 07102</p>
            <a
              href="tel:9738775534"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 877-5534
            </a>
          </div>
          <div className="rounded-2xl bg-gradient-to-b from-white/[0.035] to-white/[0.01] border border-white/[0.08] hover:border-primary/35 p-4 sm:p-5 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary mb-1">
              Surgical Center
            </p>
            <p className="font-bold text-white">Surgical Suite</p>
            <p className="text-slate-300 mt-0.5">Ridgedale Surgery Center</p>
            <p className="text-slate-300">Cedar Knolls, NJ</p>
            <p className="text-slate-300 text-xs mt-2 leading-snug">
              All LENSAR ALLY® procedures performed outpatient by Dr. Marano &amp; Dr. Raouf.
            </p>
          </div>
        </div>

        <div className="my-6 py-6 border-t border-b border-border/40 flex flex-col xl:flex-row items-center justify-between text-center xl:text-left gap-3 text-sm text-muted-foreground">
          <p className="shrink-0">
            © 2027 Marano Eye Care. Matthew Marano Jr., MD &amp; Sherief Raouf, MD. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 xl:justify-end">
            <span className="py-2">Livingston · Denville · Newark, NJ</span>
            <span className="hidden sm:inline text-border">·</span>
            <a
              href="https://www.maranoeyecare.com/your-privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Privacy Policy
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.maranoeyecare.com/our-terms"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Terms of Use
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.maranoeyecare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none font-medium"
            >
              www.maranoeyecare.com
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.onjeyecare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none font-medium"
            >
              www.onjeyecare.com
            </a>
          </div>
        </div>

        {/* Clinical References & Footnotes */}
        <FooterClinicalReferences />
      </div>
    </footer>
  );
}
