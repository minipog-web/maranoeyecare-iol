'use client';

import React, { useState, useCallback, useMemo, memo } from 'react';
import Image, { ImageProps } from 'next/image';

interface AppImageProps extends Omit<ImageProps, 'src' | 'placeholder'> {
  src: string;
  alt: string;
  fallbackSrc?: string;
  transparent?: boolean;
  placeholder?: 'blur' | 'empty';
}

const AppImage = memo(function AppImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
  quality = 85,
  placeholder = 'empty',
  blurDataURL,
  fill = false,
  sizes,
  onClick,
  fallbackSrc,
  loading = 'lazy',
  unoptimized = false,
  transparent = false,
  ...props
}: AppImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const effectiveSrc = fallbackSrc && failedSrc === src ? fallbackSrc : src;

  const isExternalUrl = useMemo(
    () => typeof effectiveSrc === 'string' && effectiveSrc.startsWith('http'),
    [effectiveSrc]
  );
  const resolvedUnoptimized = unoptimized || isExternalUrl;

  const handleError = useCallback(() => {
    if (fallbackSrc && failedSrc !== src && src !== fallbackSrc) {
      setFailedSrc(src);
    }
  }, [failedSrc, src, fallbackSrc]);

  const imageClassName = useMemo(() => {
    const classes = [className];
    if (!transparent) classes.push('bg-[#11141d]/40');
    if (onClick) classes.push('cursor-pointer hover:opacity-90 transition-opacity duration-200');
    return classes.filter(Boolean).join(' ');
  }, [className, onClick, transparent]);

  const imageProps = useMemo(() => {
    const baseProps: Omit<ImageProps, 'alt'> = {
      src: effectiveSrc,
      className: imageClassName,
      quality,
      placeholder,
      unoptimized: resolvedUnoptimized,
      onError: handleError,
      onClick,
    };

    if (priority) {
      baseProps.priority = true;
    } else {
      baseProps.loading = loading;
    }

    if (blurDataURL && placeholder === 'blur') {
      baseProps.blurDataURL = blurDataURL;
    }

    return baseProps;
  }, [
    effectiveSrc,
    imageClassName,
    quality,
    placeholder,
    blurDataURL,
    resolvedUnoptimized,
    priority,
    loading,
    handleError,
    onClick,
  ]);

  if (fill) {
    const { style, ...restProps } = props as typeof props & { style?: React.CSSProperties };
    return (
      <div className="relative" style={{ width: '100%', height: '100%' }}>
        <Image
          alt={alt}
          {...imageProps}
          fill
          sizes={sizes || '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'}
          style={{
            objectFit: className.includes('object-contain') ? 'contain' : 'cover',
            ...style,
          }}
          {...restProps}
        />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      {...imageProps}
      width={width || 400}
      height={height || 300}
      sizes={sizes}
      {...props}
    />
  );
});

AppImage.displayName = 'AppImage';

export default AppImage;
