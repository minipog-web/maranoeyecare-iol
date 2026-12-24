'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CataractEyeScene } from './CataractEyeScene';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';

interface CataractLandingHook3DProps {
  externalStage?: number;
  onStageChange?: (stageIdx: number) => void;
}

const STAGES_DATA = [
  {
    num: '01',
    stageLabel: 'Stage 01',
    ageRange: 'Ages 20–39',
    name: 'Youthful Crystalline Lens',
    metric: '99% Light Transmission',
    metricColor: 'text-cyan-400',
    finding: 'Clear lens proteins focus incoming light sharply onto the macula',
    dotColor: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.75)]',
    isCure: false,
  },
  {
    num: '02',
    stageLabel: 'Stage 02',
    ageRange: 'Ages 40–54',
    name: 'Early Protein Denaturation',
    metric: '85% Light Transmission',
    metricColor: 'text-amber-200',
    finding: 'Protein clumping scatters incoming light, causing early night glare',
    dotColor: 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.7)]',
    isCure: false,
  },
  {
    num: '03',
    stageLabel: 'Stage 03',
    ageRange: 'Ages 55–69',
    name: 'Progressive Nuclear Sclerosis',
    metric: '65% Light Transmission',
    metricColor: 'text-amber-400',
    finding: 'Lens core yellows and hardens, dulling colors and lowering contrast',
    dotColor: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.7)]',
    isCure: false,
  },
  {
    num: '04',
    stageLabel: 'Stage 04',
    ageRange: 'Ages 70+',
    name: 'Mature Dense Cataract',
    metric: '<30% Retinal Starvation',
    metricColor: 'text-rose-400',
    finding: 'Dense lens clouding blocks focused light from reaching the retina',
    dotColor: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.75)]',
    isCure: false,
  },
  {
    num: '05',
    stageLabel: 'Stage 05',
    ageRange: 'Lifelong Post-Op',
    name: 'Foldable Acrylic IOL',
    metric: '100% Optical Restoration',
    metricColor: 'text-primary',
    finding: 'Clear medical-grade acrylic restores focus and never forms a cataract again',
    dotColor: 'bg-primary shadow-[0_0_10px_rgba(197,160,89,0.9)]',
    isCure: true,
  },
];

export default function CataractLandingHook3D({
  externalStage,
  onStageChange,
}: CataractLandingHook3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CataractEyeScene | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Keep callback reference updated without triggering scene re-creation
  const onStageChangeRef = useRef(onStageChange);
  useEffect(() => {
    onStageChangeRef.current = onStageChange;
  }, [onStageChange]);

  // Track the latest stage emitted by the 3D scene to prevent feedback loops
  const lastSceneStageRef = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    let scene: CataractEyeScene;
    try {
      scene = new CataractEyeScene({
        container: containerRef.current,
        isMinimal: true,
        onProgressUpdate: (_progress, stageIdx) => {
          lastSceneStageRef.current = stageIdx;
          setActiveStageIdx(stageIdx);
          onStageChangeRef.current?.(stageIdx);
        },
      });
    } catch {
      setWebglFailed(true);
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.setPlaySpeed(0.11 * 1.0);
    if (prefersReducedMotion) {
      scene.setPlaying(false);
      setIsPlaying(false);
    }
    sceneRef.current = scene;

    const hostEl = containerRef.current;
    const handleContextLost = () => setWebglFailed(true);
    hostEl.addEventListener('mec-webgl-context-lost', handleContextLost);

    let resizeRafId: number | null = null;
    const resizeObserver = new ResizeObserver(() => {
      if (resizeRafId !== null) return;
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = null;
        scene.resize();
      });
    });
    resizeObserver.observe(containerRef.current);

    // Pause WebGL rendering loop when scrolled out of viewport to preserve mobile 60fps GPU performance
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scene.resume();
          } else {
            scene.pause();
          }
        });
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(containerRef.current);

    return () => {
      if (resizeRafId !== null) {
        cancelAnimationFrame(resizeRafId);
      }
      hostEl.removeEventListener('mec-webgl-context-lost', handleContextLost);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  // Sync external stage commands (e.g. from user clicking/hovering timeline cards)
  useEffect(() => {
    if (externalStage !== undefined && sceneRef.current) {
      if (externalStage !== lastSceneStageRef.current) {
        lastSceneStageRef.current = externalStage;
        sceneRef.current.setStage(externalStage);
        setActiveStageIdx(externalStage);
      }
    }
  }, [externalStage]);

  const togglePlay = () => {
    if (!sceneRef.current) return;
    const nextPlay = !isPlaying;
    setIsPlaying(nextPlay);
    sceneRef.current.setPlaying(nextPlay);
  };

  const handleSpeedCycle = () => {
    if (!sceneRef.current) return;
    const speeds = [1.0, 1.5, 2.5];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackSpeed(nextSpeed);
    sceneRef.current.setPlaySpeed(0.11 * nextSpeed);
  };

  const resetAngle = () => {
    if (!sceneRef.current) return;
    sceneRef.current.resetCamera();
  };

  const current = STAGES_DATA[activeStageIdx] || STAGES_DATA[0];

  return (
    <div
      className="relative w-full rounded-2xl sm:rounded-3xl bg-gradient-to-b from-[#090c14] via-[#06080e] to-[#030406] border border-white/[0.12] hover:border-primary/45 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.12)] overflow-hidden transition-[border-color,box-shadow] duration-500 group select-none"
      aria-label="3D Anatomical Cataract Formation Over Time and IOL Optical Simulation"
    >
      {/* Top Hairline Shimmer Accent */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent z-20 pointer-events-none" />

      {/* Canvas Viewport Area */}
      <div className="relative w-full h-[360px] sm:h-[360px] lg:h-[385px]">
        {webglFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0a0e1a] to-[#05070e]">
            <Icon name="EyeIcon" size={32} className="text-primary mb-3" />
            <p className="text-sm font-bold text-white mb-1">
              5-Stage Cataract Progression &amp; Acrylic IOL Overview
            </p>
            <p className="text-xs text-slate-200 max-w-sm leading-relaxed mb-4">
              Crystallin proteins cloud from 99% transmission in youth to below 30% in mature
              cataracts, then a clear acrylic IOL restores 100% focused light permanently.
            </p>
            <Link
              href="/cataract-education"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-primary text-[#000000] text-xs font-bold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Explore Full Cataract Guide</span>
              <Icon name="ArrowRightIcon" size={14} />
            </Link>
          </div>
        ) : (
          <>
            {/* Three.js canvas mounts here */}
            <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

            {/* Cinematic Vignette Overlay to Enhance Depth */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(3,4,6,0.7)_100%)]" />

            {/* TOP FLOATING HUD */}
            <div className="absolute top-2.5 inset-x-2.5 sm:top-4 sm:inset-x-4 flex items-center justify-between z-20 pointer-events-none gap-2">
              {/* Left Clinical Identification Capsule */}
              <div className="pointer-events-auto min-w-0 bg-[#060810]/95 border border-white/10 px-3 sm:px-3.5 py-2 sm:py-1.5 rounded-full shadow-xl flex items-center gap-2 sm:gap-2.5 transition-colors">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span
                    className={`relative inline-flex rounded-full h-2 w-2 ${current.dotColor}`}
                  />
                </span>
                <span className="hidden sm:inline text-xs font-mono uppercase tracking-[0.12em] text-slate-200 shrink-0">
                  {current.ageRange}
                </span>
                <span className="hidden sm:inline text-white/20 text-xs">•</span>
                <span
                  className={`min-w-0 text-xs font-semibold tracking-wide truncate ${
                    current.isCure ? 'text-primary font-bold' : 'text-white'
                  }`}
                >
                  {current.name}
                </span>
              </div>

              {/* Right Playback & Camera Toolbar (44x44px touch targets across all viewports) */}
              <div className="pointer-events-auto bg-[#060810]/95 border border-white/10 p-0.5 sm:p-1 rounded-full shadow-xl flex items-center gap-0.5 sm:gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleSpeedCycle}
                  className="min-w-[44px] min-h-[44px] px-2.5 rounded-full flex items-center justify-center text-xs font-mono font-bold text-white/90 hover:text-primary active:bg-white/10 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  title={`Playback Speed: ${playbackSpeed}x (Click to cycle)`}
                  aria-label={`Playback Speed ${playbackSpeed}x`}
                >
                  {playbackSpeed}x
                </button>
                <button
                  type="button"
                  onClick={resetAngle}
                  className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/80 hover:text-white active:bg-white/10 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  title="Reset Cross-Section View Angle"
                  aria-label="Reset Cross-Section View Angle"
                >
                  <Icon name="ArrowPathIcon" size={14} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-white/90 hover:text-primary active:bg-white/10 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  title={isPlaying ? 'Pause Time-Lapse' : 'Play Time-Lapse'}
                  aria-label={isPlaying ? 'Pause Time-Lapse' : 'Play Time-Lapse'}
                >
                  <Icon name={isPlaying ? 'PauseIcon' : 'PlayIcon'} size={14} />
                </button>
              </div>
            </div>

            {/* BOTTOM CLINICAL TELEMETRY GLASS CARD (docked below canvas on <sm to avoid occluding 3D eye) */}
            <div className="relative sm:absolute sm:bottom-4 sm:inset-x-4 z-20 sm:pointer-events-none bg-[#05070e] sm:bg-transparent border-t border-white/[0.08] sm:border-t-0">
              <div className="pointer-events-auto bg-[#05070e]/95 border-0 sm:border sm:border-white/[0.12] px-3.5 sm:px-4 py-3 sm:py-2.5 sm:rounded-2xl sm:shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 transition-colors">
                {/* Clinical Telemetry Readout */}
                <div className="flex flex-col gap-0.5 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-xs font-mono font-bold ${current.metricColor}`}>
                      {current.metric}
                    </span>
                    <span className="text-white/20 text-xs hidden sm:inline">•</span>
                    <span className="text-xs font-semibold text-white/95 leading-snug sm:truncate">
                      {current.stageLabel}: {current.name} ({current.ageRange})
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-snug line-clamp-2 sm:truncate">
                    {current.finding}
                  </p>
                </div>

                {/* Seamless Pathway to Deeper Dive on Dedicated Cataract Guide */}
                <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t border-white/[0.06] sm:border-t-0">
                  <span className="sm:hidden text-xs font-mono text-slate-200 uppercase tracking-wider">
                    Swipe to orbit
                  </span>
                  <span className="hidden xl:inline text-xs font-mono text-slate-200 uppercase tracking-wider">
                    Drag to orbit
                  </span>
                  <Link
                    href="/cataract-education#cataract-3d-simulator"
                    onClick={() => {
                      try {
                        sessionStorage.setItem('pending-scroll-hash', 'cataract-3d-simulator');
                      } catch {
                        // ignore storage errors
                      }
                      trackEvent({
                        action: 'cataract_hook_3d_click',
                        category: 'Landing Hook',
                        label: 'Explore Full 3D Simulator',
                      });
                    }}
                    className="group/cta inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-primary text-[#000000] hover:bg-accent text-xs font-bold tracking-wide transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 active:scale-[0.98] shadow-md shadow-primary/20 whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Full 3D Simulator</span>
                    <Icon
                      name="ArrowRightIcon"
                      size={12}
                      className="transition-transform duration-300 group-hover/cta:translate-x-0.5 text-black"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
