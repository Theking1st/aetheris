'use client';

import React, { useState } from 'react';
import InteractiveImage from './InteractiveImage';

interface HeroImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function HeroImage({ src, alt, className, style }: HeroImageProps) {
  return (
    <InteractiveImage src={src} alt={alt} className={className} style={style}>
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,15,35,0.35) 0%, transparent 50%)" }} />
    </InteractiveImage>
  );
}
