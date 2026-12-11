'use client';

import React, { memo, useMemo } from 'react';
import AppIcon from './AppIcon';
import AppImage from './AppImage';

interface AppLogoProps {
  src?: string; // Image source (optional)
  iconName?: string; // Icon name when no image
  size?: number; // Base size for icon/image (fallback for width/height)
  width?: number; // Explicit width
  height?: number; // Explicit height
  className?: string; // Additional classes
  priority?: boolean; // Preload only when rendered above the fold (e.g. Header)
  onClick?: () => void; // Click handler
}

const AppLogo = memo(function AppLogo({
  src = '/assets/images/marano_logo.png',
  iconName = 'SparklesIcon',
  size = 64,
  width,
  height,
  className = '',
  priority = false,
  onClick,
}: AppLogoProps) {
  // Memoize className calculation
  const containerClassName = useMemo(() => {
    const classes = ['flex items-center'];
    if (onClick) {
      classes.push(
        'cursor-pointer hover:opacity-80 transition-opacity rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none'
      );
    }
    if (className) classes.push(className);
    return classes.join(' ');
  }, [onClick, className]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={containerClassName}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {/* Show image if src provided, otherwise show icon */}
      {src ? (
        <AppImage
          src={src}
          alt="Marano Eye Care"
          width={width || size}
          height={height || size}
          sizes="(max-width: 640px) 130px, (max-width: 1280px) 160px, 220px"
          className="flex-shrink-0 object-contain"
          priority={priority}
          unoptimized={src.endsWith('.svg')}
          transparent={true}
        />
      ) : (
        <AppIcon name={iconName} size={size} className="flex-shrink-0" />
      )}
    </div>
  );
});

export default AppLogo;
