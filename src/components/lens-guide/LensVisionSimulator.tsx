'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import type { LensPageConfig, SimulatorTabId } from '@/lib/lens-pages-data';
import { handleHorizontalTabKeyDown, renderFootnoteText } from '@/lib/ui';

interface LensVisionSimulatorProps {
  config: LensPageConfig;
}

export default function LensVisionSimulator({ config }: LensVisionSimulatorProps) {
  const { scorecard, simulator, theme, eventPrefix } = config;
  const [selectedTab, setSelectedTab] = useState<SimulatorTabId>(simulator.defaultTab);

  const tabIds = simulator.tabs.map((t) => t.id);

  const selectTab = (tabId: SimulatorTabId) => {
    setSelectedTab(tabId);
    trackEvent({
      action: `${eventPrefix}_simulator_tab`,
      category: 'Engagement',
      label: tabId,
    });
  };

  return (
    <>
      {/* At-a-Glance Visual Performance Scorecard */}
      <section
        id="scorecard"
        data-speakable="scorecard"
        className="py-16 sm:py-24 relative overflow-x-clip bg-[#07090f] border-b border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-14">
            <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{scorecard.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal sm:font-medium text-foreground leading-tight mb-4 tracking-tight">
              {scorecard.heading}
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(scorecard.intro)}
            </p>
          </div>

          <div className="atelier-vitrine">
            <div className="atelier-vitrine-core p-6 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              {scorecard.items.map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm sm:text-base font-semibold text-white">
                      {item.label}
                    </span>
                    <span
                      className={`text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider ${theme.accentSoftTextClass}`}
                    >
                      {item.rating}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${item.label}: ${item.rating}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.score}
                    className="h-2.5 w-full rounded-full bg-white/[0.08] overflow-hidden"
                  >
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${theme.scoreBarGradientClass} transition-[width] duration-500`}
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-200 leading-snug">
                    {renderFootnoteText(item.detail)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Scenario Day & Night Vision Simulator */}
      <section
        id="simulator"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-simulator scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
            <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{simulator.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
              {simulator.heading}
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(simulator.intro)}
            </p>
          </div>

          <div className="max-w-5xl mx-auto atelier-vitrine-featured">
            <div className="atelier-vitrine-core p-5 sm:p-8 lg:p-10 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />

              {/* Accessible 4-Tab Bar */}
              <div
                role="tablist"
                aria-label="Visual acuity by distance and lighting"
                className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 mb-8 sm:mb-10 p-1.5 rounded-2xl sm:rounded-full bg-black/60 border border-white/10 max-w-4xl mx-auto"
              >
                {simulator.tabs.map((tab, idx) => {
                  const isActive = selectedTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      id={`${eventPrefix}-tab-${tab.id}`}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`${eventPrefix}-panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onKeyDown={(e) =>
                        handleHorizontalTabKeyDown(
                          e,
                          idx,
                          tabIds.length,
                          (nextIdx) => selectTab(tabIds[nextIdx]),
                          (i) => `${eventPrefix}-tab-${tabIds[i]}`
                        )
                      }
                      onClick={() => selectTab(tab.id)}
                      className={`flex items-center justify-center text-center min-h-[48px] py-2.5 px-2.5 sm:px-3.5 rounded-xl sm:rounded-full text-xs font-mono font-bold uppercase tracking-wide whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:outline-none ${theme.focusRingClass} ${
                        isActive
                          ? 'btn-premium-primary text-black'
                          : 'text-slate-200 hover:text-foreground hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="lg:hidden">{tab.shortLabel}</span>
                      <span className="hidden lg:inline">{tab.fullLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Panel */}
              {simulator.tabs.map((tab) => {
                if (tab.id !== selectedTab) return null;
                return (
                  <div
                    key={tab.id}
                    id={`${eventPrefix}-panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`${eventPrefix}-tab-${tab.id}`}
                    className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                  >
                    <div>
                      <div
                        className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-mono font-bold uppercase tracking-wider mb-4 ${tab.badgeClass}`}
                      >
                        {tab.badgeText}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                        {tab.title}
                      </h3>
                      <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                        {renderFootnoteText(tab.description)}
                      </p>
                      <ul className="space-y-3 text-sm text-foreground/95 font-medium">
                        {tab.bullets.map((bullet) => (
                          <li key={bullet.text} className="flex items-start gap-2.5">
                            <Icon
                              name={bullet.icon}
                              size={17}
                              className={`${bullet.iconClass} shrink-0 mt-0.5`}
                            />
                            <span className={bullet.muted ? 'text-slate-200 font-normal' : ''}>
                              {renderFootnoteText(bullet.text)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                      <AppImage
                        src={tab.imageSrc}
                        alt={tab.imageAlt}
                        fill
                        sizes="(max-width: 768px) 92vw, 560px"
                        className="object-cover"
                      />
                      <div
                        className={`absolute bottom-3 left-3 bg-[#05070c]/92 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold border border-white/15 ${tab.overlayTextClass}`}
                      >
                        {tab.overlayLabel}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
