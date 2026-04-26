'use client';

import React, { useState } from 'react';

interface InteractiveImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export default function InteractiveImage({ src, alt, className, style, children }: InteractiveImageProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className={className} style={style}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        style={{
          display: 'block',
          transition: 'transform 0.7s var(--ease-spring)',
          transform: isHovered ? 'scale(1.04)' : 'scale(1)'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      />
      {children}
    </div>
  );
}
