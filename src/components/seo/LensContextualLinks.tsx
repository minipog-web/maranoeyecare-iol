import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface LensContextualLinksProps {
  lensName: string;
}

const CONTEXTUAL_LINKS = [
  {
    href: '/compare-premium-iols',
    label: 'Compare All 4 Lenses',
    detail: 'Side-by-side optical & lifestyle matrix',
    icon: 'ScaleIcon',
    accent: 'text-primary border-primary/30 hover:border-primary/65',
  },
  {
    href: '/cataract-surgery-cost-medicare',
    label: 'Cost & Medicare Guide',
    detail: 'Coverage, HSA/FSA & 0% APR (~$171/mo per eye)',
    icon: 'CreditCardIcon',
    accent: 'text-emerald-300 border-emerald-400/30 hover:border-emerald-400/65',
  },
  {
    href: '/livingston-cataract-surgery',
    label: 'Livingston, NJ Office',
    detail: 'Essex County · 200 South Orange Ave',
    icon: 'MapPinIcon',
    accent: 'text-[#F5E4C3] border-white/15 hover:border-primary/55',
  },
  {
    href: '/denville-cataract-surgery',
    label: 'Denville, NJ Office',
    detail: 'Morris County · 16 Pocono Rd',
    icon: 'MapPinIcon',
    accent: 'text-[#F5E4C3] border-white/15 hover:border-primary/55',
  },
  {
    href: '/newark-cataract-surgery',
    label: 'Newark, NJ Office',
    detail: 'Essex County · 306 Martin L. King Blvd',
    icon: 'MapPinIcon',
    accent: 'text-[#F5E4C3] border-white/15 hover:border-primary/55',
  },
] as const;

export default function LensContextualLinks({ lensName }: LensContextualLinksProps) {
  return (
    <div
      aria-label={`${lensName} planning resources`}
      className="mt-8 luxury-glass-card rounded-3xl p-5 sm:p-6 overflow-hidden"
    >
      <div className="specular-top-light" aria-hidden="true" />
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary mb-3.5">
        Plan Your {lensName} Consultation
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5 gap-3">
        {CONTEXTUAL_LINKS.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-start gap-3 rounded-xl bg-[#0a0d14] border px-3.5 py-3 min-h-[56px] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
              idx < 2
                ? 'lg:col-span-3 xl:col-span-1'
                : idx === 4
                  ? 'sm:col-span-2 lg:col-span-2 xl:col-span-1'
                  : 'lg:col-span-2 xl:col-span-1'
            } ${item.accent}`}
          >
            <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
              <Icon name={item.icon} size={15} className="shrink-0" />
            </span>
            <div className="min-w-0">
              <span className="block text-sm font-bold text-white group-hover:text-primary transition-colors leading-snug">
                {item.label}
              </span>
              <span className="block text-xs sm:text-[13px] text-slate-200 leading-snug mt-0.5">
                {item.detail}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
