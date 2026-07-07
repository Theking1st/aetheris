'use client';

import { useState } from 'react';

const steps = [
  {
    num: '01',
    title: 'Conception & Plans 3D',
    desc: 'Architecture moderne adaptée au climat local avec visualisation 3D immersive.',
    icon: '🏗️',
    duration: '2-3 semaines'
  },
  {
    num: '02',
    title: 'Configuration Domotique',
    desc: 'Choix des scénarios de sécurité, gestion énergétique et éclairage intelligent.',
    icon: '🔌',
    duration: '1 semaine'
  },
  {
    num: '03',
    title: 'Gros Œuvre & Suivi Connecté',
    desc: 'Suivi de chantier transparent avec rapports hebdomadaires et photos en temps réel.',
    icon: '📊',
    duration: '4-6 mois'
  },
  {
    num: '04',
    title: 'Remise des Clés & Maintenance',
    desc: 'Garantie décennale sur la structure et support domotique 24/7.',
    icon: '🔑',
    duration: 'À vie'
  },
];

export default function ProjectTimeline() {
  return (
    <section className="py-20">
      <div className="text-center mb-16">
        <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4" style={{ background: "var(--accent-jade)", color: "#fff" }}>
          Notre Processus
        </div>
        <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl mb-4">
          Votre projet en <span style={{ color: "var(--accent-jade)" }}>4 étapes claires</span>
        </h2>
        <p className="max-w-2xl mx-auto" style={{ fontSize: "1rem", color: "var(--text-2)", lineHeight: 1.7 }}>
          De la conception à la remise des clés, chaque étape est planifiée pour garantir qualité et transparence.
        </p>
      </div>

      {/* Desktop Horizontal Timeline */}
      <div className="hidden lg:block">
        <div className="relative">
          {/* Line */}
          <div className="absolute top-12 left-0 right-0 h-0.5" style={{ background: "linear-gradient(to right, var(--accent-jade), var(--accent))" }} />
          
          <div className="grid grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                {/* Circle */}
                <div className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-3xl mb-6 relative z-10" style={{ background: "var(--surface)", border: "3px solid var(--accent-jade)", boxShadow: "0 0 30px -10px rgba(5,150,105,0.3)" }}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <div className="text-center">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3" style={{ background: "rgba(5,150,105,0.15)", color: "var(--accent-jade)" }}>
                    {step.duration}
                  </span>
                  <h3 className="display-text text-lg font-bold mb-2" style={{ color: "var(--text)" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Vertical Timeline */}
      <div className="lg:hidden">
        <div className="relative max-w-md mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5" style={{ background: "linear-gradient(to bottom, var(--accent-jade), var(--accent))" }} />
          
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative pl-20">
                {/* Circle */}
                <div className="absolute left-0 w-16 h-16 rounded-full flex items-center justify-center text-2xl" style={{ background: "var(--surface)", border: "3px solid var(--accent-jade)", boxShadow: "0 0 30px -10px rgba(5,150,105,0.3)" }}>
                  {step.icon}
                </div>
                
                {/* Content */}
                <div className="p-5 rounded-2xl" style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(5,150,105,0.15)", color: "var(--accent-jade)" }}>
                      {step.duration}
                    </span>
                    <span className="text-xs font-bold" style={{ color: "var(--text-muted)" }}>
                      {step.num}
                    </span>
                  </div>
                  <h3 className="display-text text-lg font-bold mb-2" style={{ color: "var(--text)" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
