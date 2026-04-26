'use client';

import React from 'react';
import InteractiveImage from './InteractiveImage';

interface ServiceCardProps {
  service: {
    num: string;
    badge: string;
    badgeType: string;
    title: string;
    desc: string;
    features: string[];
    img: string;
    color: string;
    iconColor: string;
  };
  idx: number;
}

export default function ServiceCard({ service, idx }: ServiceCardProps) {
  return (
    <div
      className="card overflow-hidden lift anim-once anim-scale"
      style={{ animationDelay: `${idx * 100}ms` }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
        <InteractiveImage
          src={service.img}
          alt={service.title}
          className="w-full h-full"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(15,15,35,0.6))" }} />
        <span className="absolute top-4 left-4">
          <span className={`pill ${service.badgeType}`}>{service.badge}</span>
        </span>
        <span className="absolute bottom-4 right-4 display-text text-white font-black opacity-20 text-6xl"
          style={{ lineHeight: 1 }}>{service.num}</span>
      </div>
      {/* Content */}
      <div style={{ padding: "1.75rem" }}>
        <h3 className="display-text text-xl mb-2">{service.title}</h3>
        <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--text-2)" }}>{service.desc}</p>
        <ul className="space-y-2">
          {service.features.map((f, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm" style={{ color: "var(--text-muted)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={service.iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
