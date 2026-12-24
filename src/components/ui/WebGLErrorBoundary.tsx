'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackDescription?: string;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
}

export default class WebGLErrorBoundary extends React.Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    // Graceful fallback handled in render
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="region"
          aria-label="Interactive eye model fallback"
          className="rounded-2xl border border-primary/30 bg-[#0b0e16] p-6 sm:p-8 text-center flex flex-col items-center justify-center min-h-[300px] gap-3"
        >
          <span className="w-11 h-11 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
            <Icon name="EyeIcon" size={22} />
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-white">
            {this.props.fallbackTitle || '3D Eye Model Unavailable on This Device'}
          </h3>
          <p className="text-sm text-slate-200 max-w-md leading-relaxed">
            {this.props.fallbackDescription ||
              'Use the 5-stage clinical selector below to explore how cataracts progress and how a clear acrylic IOL restores crisp vision.'}
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
