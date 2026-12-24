'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CataractEyeScene, CameraViewMode, LandmarkMap } from './CataractEyeScene';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';

export interface CataractEducation3DViewerProps {
  activeStageId?: number;
  onStageChange?: (stageId: number) => void;
  hideStageDeck?: boolean;
  className?: string;
}

const STAGES = [
  {
    id: 1,
    name: 'Youthful Lens',
    progress: 0.05,
    transmission: '99%',
    status: '100% Focused Transmission',
    color: 'text-cyan-400',
  },
  {
    id: 2,
    name: 'Early Clouding',
    progress: 0.35,
    transmission: '85%',
    status: 'Mild Halo & Glare Scatter',
    color: 'text-amber-300',
  },
  {
    id: 3,
    name: 'Nuclear Sclerosis',
    progress: 0.65,
    transmission: '65%',
    status: 'Severe Yellow Filtering & Scatter',
    color: 'text-amber-500',
  },
  {
    id: 4,
    name: 'Advanced Opaque',
    progress: 0.95,
    transmission: '<30%',
    status: 'Critical Retinal Light Starvation',
    color: 'text-red-400',
  },
  {
    id: 5,
    name: 'Clear Acrylic IOL',
    progress: 1.0,
    isIOL: true,
    transmission: '100%',
    status: 'Permanent Crystal Clarity Restored',
    color: 'text-primary',
  },
];

export default function CataractEducation3DViewer({
  activeStageId = 1,
  onStageChange,
  hideStageDeck = false,
  className = '',
}: CataractEducation3DViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<CataractEyeScene | null>(null);
  const isInitialSync = useRef(true);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentProgress, setCurrentProgress] = useState(0.0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [showLabels, setShowLabels] = useState(true);
  const [isIOLActive, setIsIOLActive] = useState(false);
  const [cameraView, setCameraView] = useState<CameraViewMode>('crossSection');
  const [webglFailed, setWebglFailed] = useState(false);

  // Dynamic 3D-to-screen projected anatomical landmarks
  const [landmarks, setLandmarks] = useState<LandmarkMap>({
    cornea: { x: 33, y: 50, visible: true },
    lens: { x: 42, y: 44, visible: true },
    opticNerve: { x: 72, y: 44, visible: true },
    macula: { x: 74, y: 54, visible: true },
  });

  // Initialize Three.js scene
  useEffect(() => {
    if (!containerRef.current) return;

    let scene: CataractEyeScene;
    try {
      scene = new CataractEyeScene({
        container: containerRef.current,
        isMinimal: false,
        onProgressUpdate: (progress, stageIdx) => {
          setCurrentProgress(progress);
          setActiveStageIdx(stageIdx);
          setIsIOLActive(stageIdx === 4);
        },
        onLandmarksUpdate: (newLandmarks) => {
          setLandmarks(newLandmarks);
        },
      });
    } catch {
      setWebglFailed(true);
      return;
    }
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scene.setPlaySpeed(0.1 * 1.0);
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

  // Sync landmark projection gating with showLabels and desktop viewport
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const sync = () => {
      sceneRef.current?.setLandmarksEnabled(showLabels && desktopQuery.matches);
    };
    sync();
    desktopQuery.addEventListener?.('change', sync);
    return () => desktopQuery.removeEventListener?.('change', sync);
  }, [showLabels]);

  // Sync external stage prop changes
  useEffect(() => {
    if (!sceneRef.current) return;
    if (isInitialSync.current) {
      isInitialSync.current = false;
      return;
    }

    const stage = STAGES.find((s) => s.id === activeStageId);
    if (!stage) return;

    sceneRef.current.setPlaying(false);
    setIsPlaying(false);

    if (stage.isIOL) {
      setIsIOLActive(true);
      sceneRef.current.setIOLMode(true);
      setCurrentProgress(1.0);
      setActiveStageIdx(4);
    } else {
      setIsIOLActive(false);
      sceneRef.current.setIOLMode(false);
      sceneRef.current.setProgress(stage.progress);
      setCurrentProgress(stage.progress);
      setActiveStageIdx(stage.id - 1);
    }
  }, [activeStageId]);

  // Handle stage tab click
  const handleStageClick = (stage: (typeof STAGES)[0]) => {
    if (!sceneRef.current) return;

    trackEvent({
      action: 'cataract_3d_stage_click',
      category: '3D Education',
      label: stage.name,
    });

    sceneRef.current.setPlaying(false);
    setIsPlaying(false);

    if (stage.isIOL) {
      setIsIOLActive(true);
      sceneRef.current.setIOLMode(true);
      setCurrentProgress(1.0);
      setActiveStageIdx(4);
      onStageChange?.(5);
    } else {
      setIsIOLActive(false);
      sceneRef.current.setIOLMode(false);
      sceneRef.current.setProgress(stage.progress);
      setCurrentProgress(stage.progress);
      setActiveStageIdx(stage.id - 1);
      onStageChange?.(stage.id);
    }
  };

  // Play / Pause Toggle
  const togglePlay = () => {
    if (!sceneRef.current) return;
    const nextPlay = !isPlaying;
    setIsPlaying(nextPlay);
    if (nextPlay && isIOLActive) {
      setIsIOLActive(false);
      sceneRef.current.setIOLMode(false);
    }
    sceneRef.current.setPlaying(nextPlay);
  };

  // Timeline Scrubber Change
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentProgress(val);
    if (sceneRef.current) {
      if (isIOLActive) {
        setIsIOLActive(false);
        sceneRef.current.setIOLMode(false);
      }
      sceneRef.current.setProgress(val);
    }
  };

  // Speed Toggle
  const handleSpeedCycle = () => {
    const speeds = [0.75, 1.0, 1.5];
    const nextIdx = (speeds.indexOf(playbackSpeed) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackSpeed(nextSpeed);
    if (sceneRef.current) {
      sceneRef.current.setPlaySpeed(0.1 * nextSpeed);
    }
  };

  // Camera View Switching
  const handleResetAngle = () => {
    setCameraView('crossSection');
    sceneRef.current?.resetCamera();
  };

  const handleViewChange = (view: CameraViewMode) => {
    setCameraView(view);
    sceneRef.current?.setCameraView(view);
  };

  // Active stage details
  const activeStage = STAGES[activeStageIdx] || STAGES[0];
  const transmissionNum = isIOLActive
    ? 100
    : Math.max(20, Math.round(99 - Math.pow(currentProgress, 1.1) * 75));
  const proteinIndex = isIOLActive ? 0 : Math.round(currentProgress * 100);

  return (
    <div
      className={`relative w-full rounded-3xl bg-gradient-to-b from-[#090b10] via-[#07090e] to-[#040508] border border-white/[0.12] shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden ${className}`}
      aria-label="3D Anatomical Cataract Formation Time-Lapse"
    >
      {/* Top Header & Clinical Telemetry Bar */}
      <div className="p-4 sm:p-6 border-b border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/[0.01]">
        <div>
          <div className="flex items-center gap-2.5 mb-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-bold uppercase tracking-[0.18em]">
              <Icon name="EyeIcon" size={13} />
              <span>3D Biometric Ocular Time-Lapse</span>
            </span>
            <span className="hidden sm:inline text-white/30 text-xs">•</span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Sagittal Cutaway · Crystalline Lens
            </span>
          </div>
          <h2 className="font-display text-lg sm:text-2xl font-light text-foreground">
            Progressive Lens Protein Aggregation &amp; Light Scatter
          </h2>
        </div>

        {/* Live Telemetry Gauges */}
        <div className="grid grid-cols-2 md:flex items-stretch md:items-center gap-2.5 sm:gap-4 w-full md:w-auto shrink-0">
          {/* Light Transmission Meter */}
          <div className="px-3 sm:px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2.5 sm:gap-3 shadow-inner min-w-0">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold truncate">
                Light Transmission
              </p>
              <p className="text-xs sm:text-sm font-bold text-foreground font-mono">
                {transmissionNum}%
              </p>
            </div>
          </div>

          {/* Protein Clumping Index */}
          <div className="px-3 sm:px-3.5 py-2 rounded-xl bg-black/60 border border-white/10 flex items-center gap-2.5 sm:gap-3 shadow-inner min-w-0">
            <div
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                proteinIndex > 60
                  ? 'bg-amber-600'
                  : proteinIndex > 25
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
              }`}
            />
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold truncate">
                Protein Opacity
              </p>
              <p className="text-xs sm:text-sm font-bold text-foreground font-mono truncate">
                {proteinIndex}% Clumping
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3D WebGL Canvas Area */}
      <div className="relative w-full h-[360px] sm:h-[440px] md:h-[500px] lg:h-[540px] bg-gradient-to-b from-[#06080d] via-[#040508] to-[#020305] select-none cursor-grab active:cursor-grabbing">
        {webglFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center cursor-default">
            <Icon name="EyeIcon" size={36} className="text-primary mb-3" />
            <p className="text-base font-bold text-white mb-1.5">
              5-Stage Cataract Progression &amp; Acrylic IOL Overview
            </p>
            <p className="text-xs sm:text-sm text-slate-200 max-w-md leading-relaxed mb-4">
              Select any stage below to inspect how crystallin protein clumping reduces retinal
              light transmission from 99% to below 30%, and how a permanent acrylic IOL restores
              100% focused clarity.
            </p>
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-primary text-[#000000] text-xs font-bold hover:bg-accent transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Schedule 3D Biometry Evaluation</span>
              <Icon name="ArrowRightIcon" size={14} />
            </a>
          </div>
        ) : (
          <>
            {/* Three.js mounts here */}
            <div ref={containerRef} className="w-full h-full" />

            {/* Dynamic 3D-Anchored Anatomical Labels & Precision Leader Lines */}
            {showLabels && (
              <div className="absolute inset-0 pointer-events-none z-10 hidden md:block">
                {/* SVG Precision Leader Lines */}
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow
                        dx="0"
                        dy="0"
                        stdDeviation="0.4"
                        floodColor="#ffffff"
                        floodOpacity="0.3"
                      />
                    </filter>
                  </defs>

                  {/* Cornea Leader Line (Cyan) */}
                  {landmarks.cornea.visible &&
                    (() => {
                      const px = landmarks.cornea.x;
                      const py = landmarks.cornea.y;
                      const cardLeft = Math.max(3, Math.min(22, px - 16));
                      const cardTop = Math.max(5, Math.min(24, py - 28));
                      const anchorX = cardLeft + 14;
                      const anchorY = cardTop + 5;
                      const elbowX = px - 4;
                      const elbowY = py - 14;
                      return (
                        <g className="text-cyan-400">
                          <polyline
                            points={`${px},${py} ${elbowX},${elbowY} ${anchorX},${anchorY}`}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="1.2"
                            strokeDasharray="2 1.5"
                            vectorEffect="non-scaling-stroke"
                            opacity="0.8"
                          />
                          <circle cx={anchorX} cy={anchorY} r="0.6" fill="#38bdf8" />
                        </g>
                      );
                    })()}

                  {/* Crystalline Lens Leader Line (Primary Gold) */}
                  {landmarks.lens.visible &&
                    (() => {
                      const px = landmarks.lens.x;
                      const py = landmarks.lens.y;
                      const cardLeft = Math.max(28, Math.min(48, px - 7));
                      const cardTop = Math.max(4, Math.min(18, py - 32));
                      const anchorX = cardLeft + 8;
                      const anchorY = cardTop + 6;
                      const elbowX = px;
                      const elbowY = py - 14;
                      return (
                        <g className="text-primary">
                          <polyline
                            points={`${px},${py} ${elbowX},${elbowY} ${anchorX},${anchorY}`}
                            fill="none"
                            stroke="#c5a059"
                            strokeWidth="1.4"
                            strokeDasharray="2 1.5"
                            vectorEffect="non-scaling-stroke"
                            opacity="0.9"
                          />
                          <circle cx={anchorX} cy={anchorY} r="0.7" fill="#c5a059" />
                        </g>
                      );
                    })()}

                  {/* Optic Nerve Leader Line (Rose/Nasal) */}
                  {landmarks.opticNerve.visible &&
                    (() => {
                      const px = landmarks.opticNerve.x;
                      const py = landmarks.opticNerve.y;
                      const cardLeft = Math.max(72, Math.min(84, px + 3));
                      const cardTop = Math.max(16, Math.min(28, py - 20));
                      const anchorX = cardLeft;
                      const anchorY = cardTop + 5;
                      const elbowX = px + 2;
                      const elbowY = py - 8;
                      return (
                        <g className="text-rose-400">
                          <polyline
                            points={`${px},${py} ${elbowX},${elbowY} ${anchorX},${anchorY}`}
                            fill="none"
                            stroke="#fb7185"
                            strokeWidth="1.2"
                            strokeDasharray="2 1.5"
                            vectorEffect="non-scaling-stroke"
                            opacity="0.8"
                          />
                          <circle cx={anchorX} cy={anchorY} r="0.6" fill="#fb7185" />
                        </g>
                      );
                    })()}

                  {/* Macula Leader Line (Amber/Focal Spot) */}
                  {landmarks.macula.visible &&
                    (() => {
                      const px = landmarks.macula.x;
                      const py = landmarks.macula.y;
                      const cardLeft = Math.max(68, Math.min(84, px + 4));
                      const cardTop = Math.min(82, Math.max(64, py + 12));
                      const anchorX = cardLeft;
                      const anchorY = cardTop + 4;
                      const elbowX = px + 3;
                      const elbowY = py + 8;
                      return (
                        <g className="text-amber-400">
                          <polyline
                            points={`${px},${py} ${elbowX},${elbowY} ${anchorX},${anchorY}`}
                            fill="none"
                            stroke="#fbbf24"
                            strokeWidth="1.3"
                            strokeDasharray="2 1.5"
                            vectorEffect="non-scaling-stroke"
                            opacity="0.9"
                          />
                          <circle cx={anchorX} cy={anchorY} r="0.6" fill="#fbbf24" />
                        </g>
                      );
                    })()}
                </svg>

                {/* Target Pinpoint Indicators (Directly on 3D Physical Structures) */}
                {/* 1. Cornea Target Pin */}
                {landmarks.cornea.visible && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
                    style={{ left: `${landmarks.cornea.x}%`, top: `${landmarks.cornea.y}%` }}
                  >
                    <div className="w-3.5 h-3.5 rounded-full border border-cyan-400/80 bg-cyan-400/20 absolute" />
                    <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8] border border-white" />
                  </div>
                )}

                {/* 2. Crystalline Lens Target Pin */}
                {landmarks.lens.visible && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
                    style={{ left: `${landmarks.lens.x}%`, top: `${landmarks.lens.y}%` }}
                  >
                    <div className="w-4 h-4 rounded-full border border-primary/80 bg-primary/25 absolute" />
                    <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_12px_rgba(197,160,89,0.9)] border border-white" />
                  </div>
                )}

                {/* 3. Optic Nerve Target Pin */}
                {landmarks.opticNerve.visible && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
                    style={{
                      left: `${landmarks.opticNerve.x}%`,
                      top: `${landmarks.opticNerve.y}%`,
                    }}
                  >
                    <div className="w-3.5 h-3.5 rounded-full border border-rose-400/80 bg-rose-400/20 absolute" />
                    <div className="w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185] border border-white" />
                  </div>
                )}

                {/* 4. Macula Target Pin */}
                {landmarks.macula.visible && (
                  <div
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center"
                    style={{ left: `${landmarks.macula.x}%`, top: `${landmarks.macula.y}%` }}
                  >
                    <div className="w-4 h-4 rounded-full border border-amber-400/80 bg-amber-400/25 absolute" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_#fbbf24] border border-white" />
                  </div>
                )}

                {/* Anchored Callout Badges in Balanced Quadrants */}
                {/* 1. Cornea Badge (Upper-Left Quadrant) */}
                {landmarks.cornea.visible &&
                  (() => {
                    const px = landmarks.cornea.x;
                    const py = landmarks.cornea.y;
                    const cardLeft = Math.max(3, Math.min(22, px - 16));
                    const cardTop = Math.max(5, Math.min(24, py - 28));
                    return (
                      <div
                        className="absolute pointer-events-auto"
                        style={{ left: `${cardLeft}%`, top: `${cardTop}%` }}
                      >
                        <div className="bg-[#070a12]/92 px-3 py-1.5 rounded-xl border border-cyan-500/35 text-xs shadow-2xl flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                            <span className="text-xs uppercase tracking-wider font-semibold text-cyan-300">
                              Anterior Optics
                            </span>
                          </div>
                          <span className="font-bold text-white leading-tight">
                            Cornea &amp; Anterior Chamber
                          </span>
                          <span className="text-xs text-cyan-200 leading-tight">
                            Initial Light Refraction
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                {/* 2. Crystalline Lens Badge (Upper-Center Quadrant) */}
                {landmarks.lens.visible &&
                  (() => {
                    const px = landmarks.lens.x;
                    const py = landmarks.lens.y;
                    const cardLeft = Math.max(28, Math.min(48, px - 7));
                    const cardTop = Math.max(4, Math.min(18, py - 32));
                    return (
                      <div
                        className="absolute pointer-events-auto"
                        style={{ left: `${cardLeft}%`, top: `${cardTop}%` }}
                      >
                        <div className="bg-[#070a12]/92 px-3.5 py-1.5 rounded-xl border border-primary/50 text-xs shadow-[0_0_20px_rgba(197,160,89,0.25)] flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-xs uppercase tracking-wider font-bold text-primary">
                              {isIOLActive ? 'Permanent Replacement' : 'Cataract Focus Site'}
                            </span>
                          </div>
                          <span className="font-bold text-white leading-tight">
                            {isIOLActive ? 'Clear Acrylic IOL' : 'Crystalline Lens'}
                          </span>
                          <span className="text-xs text-amber-200 leading-tight">
                            {isIOLActive
                              ? '100% Focused Transmission · Never Clouds'
                              : activeStageIdx === 0
                                ? 'Soluble Protein Grid · 0% Scatter'
                                : `${STAGES[activeStageIdx]?.status} (${STAGES[activeStageIdx]?.transmission})`}
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                {/* 3. Optic Nerve Badge (Upper-Right Quadrant) */}
                {landmarks.opticNerve.visible &&
                  (() => {
                    const px = landmarks.opticNerve.x;
                    const py = landmarks.opticNerve.y;
                    const cardLeft = Math.max(72, Math.min(84, px + 3));
                    const cardTop = Math.max(16, Math.min(28, py - 20));
                    return (
                      <div
                        className="absolute pointer-events-auto"
                        style={{ left: `${cardLeft}%`, top: `${cardTop}%` }}
                      >
                        <div className="bg-[#070a12]/92 px-3 py-1.5 rounded-xl border border-rose-500/35 text-xs shadow-2xl flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                            <span className="text-xs uppercase tracking-wider font-semibold text-rose-300">
                              Nasal Fundus
                            </span>
                          </div>
                          <span className="font-bold text-white leading-tight">
                            Optic Nerve Head &amp; Arcades
                          </span>
                          <span className="text-xs text-rose-200 leading-tight">
                            Retinal Vessels &amp; Cranial CN II
                          </span>
                        </div>
                      </div>
                    );
                  })()}

                {/* 4. Macula Badge (Lower-Right Quadrant) */}
                {landmarks.macula.visible &&
                  (() => {
                    const px = landmarks.macula.x;
                    const py = landmarks.macula.y;
                    const cardLeft = Math.max(68, Math.min(84, px + 4));
                    const cardTop = Math.min(82, Math.max(64, py + 12));
                    return (
                      <div
                        className="absolute pointer-events-auto"
                        style={{ left: `${cardLeft}%`, top: `${cardTop}%` }}
                      >
                        <div className="bg-[#070a12]/92 px-3.5 py-1.5 rounded-xl border border-amber-500/40 text-xs shadow-[0_0_20px_rgba(251,191,36,0.2)] flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            <span className="text-xs uppercase tracking-wider font-bold text-amber-300">
                              Visual Axis Target
                            </span>
                          </div>
                          <span className="font-bold text-white leading-tight">
                            Macula &amp; Fovea Centralis
                          </span>
                          <span className="text-xs text-amber-200 leading-tight">
                            Collimated Focus Point
                          </span>
                        </div>
                      </div>
                    );
                  })()}
              </div>
            )}

            {/* In-Canvas Floating Interactive Controls (Reset angle, toggle labels, camera viewpoints) */}
            <div className="absolute top-3 inset-x-3 sm:inset-x-auto sm:top-4 sm:right-4 flex flex-wrap items-center justify-between sm:justify-end gap-1.5 sm:gap-2 z-20">
              {/* Camera Viewpoint Selector */}
              <div className="flex flex-wrap items-center gap-1 bg-black/80 p-1 rounded-xl border border-white/10 md:backdrop-blur-md shadow-lg min-w-0">
                <button
                  type="button"
                  aria-pressed={cameraView === 'crossSection'}
                  onClick={() => handleViewChange('crossSection')}
                  className={`min-h-[44px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    cameraView === 'crossSection'
                      ? 'bg-primary/25 border border-primary/50 text-primary shadow-[0_0_10px_rgba(197,160,89,0.25)]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                  title="Anatomical Cutaway Overview"
                >
                  {cameraView === 'crossSection' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  )}
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  aria-pressed={cameraView === 'lensFocus'}
                  onClick={() => handleViewChange('lensFocus')}
                  className={`min-h-[44px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    cameraView === 'lensFocus'
                      ? 'bg-primary/30 border border-primary/60 text-primary shadow-[0_0_12px_rgba(197,160,89,0.35)]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                  title="Zoom in directly onto Crystalline Lens"
                >
                  {cameraView === 'lensFocus' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  )}
                  <span>Lens Macro</span>
                </button>
                <button
                  type="button"
                  aria-pressed={cameraView === 'anterior'}
                  onClick={() => handleViewChange('anterior')}
                  className={`min-h-[44px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    cameraView === 'anterior'
                      ? 'bg-primary/25 border border-primary/50 text-primary shadow-[0_0_10px_rgba(197,160,89,0.25)]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                  title="Slit-Lamp Anterior Pupil View"
                >
                  {cameraView === 'anterior' && (
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  )}
                  <span>Slit-Lamp</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-pressed={showLabels}
                  onClick={() => setShowLabels(!showLabels)}
                  title="Toggle Anatomical Labels"
                  aria-label="Toggle Anatomical Labels"
                  className={`hidden md:inline-flex items-center min-h-[44px] px-3 py-2 rounded-xl border transition-colors text-xs font-semibold backdrop-blur-md touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    showLabels
                      ? 'bg-primary/20 border-primary/50 text-primary'
                      : 'bg-black/50 border-white/10 text-muted-foreground hover:text-white'
                  }`}
                >
                  <span className="mr-1.5">Labels</span>
                  <Icon name="TagIcon" size={14} className="inline" />
                </button>

                <button
                  type="button"
                  onClick={handleResetAngle}
                  title="Reset 3D Angle"
                  aria-label="Reset 3D Angle"
                  className="min-w-[44px] min-h-[44px] p-2.5 rounded-xl bg-black/80 border border-white/15 hover:border-white/30 text-slate-200 hover:text-white transition-colors md:backdrop-blur-md flex items-center justify-center touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <Icon name="ArrowPathIcon" size={15} />
                </button>
              </div>
            </div>

            {/* Drag Hint Watermark */}
            <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 pointer-events-none flex items-center gap-1.5 text-xs uppercase tracking-wider text-slate-200 bg-black/75 px-3 py-1 rounded-full border border-white/10 whitespace-nowrap">
              <Icon name="HandRaisedIcon" size={12} />
              <span className="sm:hidden">Swipe horizontally to orbit</span>
              <span className="hidden sm:inline">Click &amp; drag to orbit eye angle</span>
            </div>
          </>
        )}
      </div>

      {/* Interactive Bottom Control Deck: Scrubber, Playback & Stage Pills */}
      <div className="p-4 sm:p-6 bg-[#080a10] border-t border-white/[0.08] space-y-4">
        {/* Scrubber & Playback Controls Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Play/Pause Button */}
            <button
              type="button"
              onClick={togglePlay}
              className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-xl bg-primary text-black flex items-center justify-center font-bold hover:bg-accent transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 shadow-[0_0_15px_rgba(197,160,89,0.3)] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              title={isPlaying ? 'Pause Time-Lapse' : 'Play Time-Lapse'}
              aria-label={isPlaying ? 'Pause Time-Lapse' : 'Play Time-Lapse'}
            >
              <Icon name={isPlaying ? 'PauseIcon' : 'PlayIcon'} size={18} />
            </button>

            {/* Mobile Speed Toggle right next to Play/Pause for compact thumb reach */}
            <button
              type="button"
              onClick={handleSpeedCycle}
              className="sm:hidden min-h-[44px] px-3.5 py-2 rounded-xl bg-white/[0.05] border border-white/[0.12] text-xs font-mono font-semibold text-slate-200 active:bg-white/10 transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label={`Playback Speed ${playbackSpeed}x`}
            >
              {playbackSpeed}x Speed
            </button>
          </div>

          {/* Continuous Timeline Slider */}
          <div className="flex-1 w-full flex items-center gap-2.5 sm:gap-3 min-h-[44px]">
            <span className="text-xs font-mono text-slate-300 uppercase tracking-wider shrink-0">
              Youth (20s)
            </span>
            <div className="relative flex-1 flex items-center py-2">
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.005"
                value={isIOLActive ? 1.0 : currentProgress}
                onChange={handleSliderChange}
                aria-label="Cataract Progression Timeline Scrubber"
                aria-valuetext={`Stage ${activeStage.id}: ${activeStage.name}, ${activeStage.transmission} light transmission`}
                className="w-full h-2.5 rounded-lg bg-white/15 appearance-none cursor-pointer accent-primary touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <span className="text-xs font-mono text-slate-300 uppercase tracking-wider shrink-0">
              Mature (70s+)
            </span>
          </div>

          {/* Desktop Speed Toggle */}
          <button
            type="button"
            onClick={handleSpeedCycle}
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono font-semibold text-muted-foreground hover:text-white transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            title="Playback Speed"
            aria-label={`Playback Speed ${playbackSpeed}x`}
          >
            {playbackSpeed}x Speed
          </button>
        </div>

        {/* 5 Stage Quick Selection Deck (hidden when page provides unified stage deck) */}
        {!hideStageDeck && (
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2 border-t border-white/[0.06]">
            {STAGES.map((stage) => {
              const isSelected = isIOLActive ? stage.isIOL : activeStageIdx === stage.id - 1;

              return (
                <button
                  key={stage.id}
                  type="button"
                  aria-pressed={Boolean(isSelected)}
                  onClick={() => handleStageClick(stage)}
                  className={`flex flex-col items-start p-3 rounded-xl border text-left transition-colors min-h-[64px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    stage.isIOL ? 'col-span-2 sm:col-span-1' : ''
                  } ${
                    isSelected
                      ? stage.isIOL
                        ? 'bg-primary/20 border-primary text-foreground shadow-[0_0_15px_rgba(197,160,89,0.3)]'
                        : 'bg-white/[0.1] border-primary/70 text-foreground shadow-md'
                      : 'bg-black/30 border-white/[0.06] hover:border-white/20 text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                      {stage.isIOL ? 'Stage 05' : `Stage 0${stage.id}`}
                    </span>
                    <span className={`text-xs font-bold ${stage.color}`}>{stage.transmission}</span>
                  </div>
                  <span className="text-xs font-semibold text-foreground leading-tight">
                    {stage.name}
                  </span>
                  <span className="text-xs text-slate-200 truncate w-full mt-0.5">
                    {stage.status}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Stage Clinical Explanation Callout */}
        <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 text-foreground/90 leading-relaxed">
            <span className="text-primary font-bold">Clinical Ray Finding:</span>
            <span className="text-muted-foreground">
              {activeStage.status}: {transmissionNum}% of incoming light reaches the retina.
            </span>
          </div>
          {isIOLActive ? (
            <span className="w-fit text-primary font-bold text-xs shrink-0 bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
              ✓ Acrylic Permanent Replacement Active
            </span>
          ) : (
            <span className="text-amber-300 font-medium text-xs shrink-0">
              Phase 0{activeStage.id} In Progress
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
