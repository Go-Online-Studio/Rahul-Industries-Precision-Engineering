'use client';

import { useState } from 'react';
import { Factory } from 'lucide-react';

interface SafePictureProps {
  smSrc: string;
  lgSrc: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
}

export default function SafePicture({
  smSrc,
  lgSrc,
  alt,
  width,
  height,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = 'h-full w-full object-cover',
  containerClassName = '',
  fallbackLabel,
}: SafePictureProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-blueprint-grid p-6 text-center text-steel-700 ${containerClassName}`}
        style={{ aspectRatio: `${width} / ${height}` }}
        role="img"
        aria-label={alt}
      >
        <Factory className="h-8 w-8 text-steel-600" aria-hidden="true" />
        <span className="text-xs font-medium text-ink-secondary">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={lgSrc}
      srcSet={`${smSrc} 640w, ${lgSrc} 960w`}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
