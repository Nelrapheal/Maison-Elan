'use client';

import React, { useState } from 'react';
import { ProductImage } from '@/types/product';

interface ProductVisualProps {
  image: ProductImage;
  fallbackTitle: string;
  className?: string;
  priority?: boolean;
  hoverZoom?: boolean;
}

export default function ProductVisual({
  image,
  fallbackTitle,
  className = '',
  hoverZoom = false,
}: ProductVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !image?.src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-[#EEEAE2] p-6 text-center ${className}`}
      >
        <span className="font-serif-editorial text-xl text-[#171717]">
          {fallbackTitle}
        </span>
        <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#A99D8D]">
          MAISON ÉLAN Atelier
        </span>
      </div>
    );
  }

  const baseScale = image.scale ?? 1;
  const transformStyle =
    baseScale !== 1 ? `scale(${baseScale})` : undefined;

  return (
    <img
      src={image.src}
      alt={image.alt || fallbackTitle}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{
        objectPosition: image.objectPosition || '50% 35%',
        transform: transformStyle,
        filter: image.filter,
      }}
      className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
        hoverZoom ? 'group-hover:scale-[1.06]' : ''
      } ${className}`}
    />
  );
}
