'use client';

import { useState } from 'react';

export default function SmartHouseSection() {
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      title: "Sécurité Biométrique & Caméras IA",
      description: "Contrôlez les accès à distance. Recevez des alertes intelligentes en temps réel avec reconnaissance faciale intégrée.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <path d="M9 12l2 2 4-4"/>
        </svg>
      ),
      metric: "Sécurité +99%"
    },
    {
      title: "Gestion d'Énergie Automatisée",
      description: "Des capteurs intelligents coupent les appareils inutilisés et optimisent la climatisation selon votre présence.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
        </svg>
      ),
      metric: "-30% sur vos factures"
    },
    {
      title: "Éclairage Scénarisé",
      description: "Créez des ambiances personnalisées (Cinéma, Travail, Repos) contrôlables à la voix ou via votre smartphone.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18h6"/>
          <path d="M10 22h4"/>
          <path d="M12 2v1"/>
          <path d="M12 2a7 7 0 0 1 7 7c0 2.38-1.19 4.47-3 5.74V17a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 0 1 7-7z"/>
        </svg>
      ),
      metric: "100% LED connecté"
    }
  ];

  return (
    <section className="py-20" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <div className="mx-auto max-w-6xl px-6">
        
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <span className="pill pill-jade" style={{ fontSize: "0.72rem" }}>
            Innovation BTP & Immo
          </span>
          <h2 className="display-text mt-4 text-3xl sm:text-4xl lg:text-5xl">
            Conception de <span className="gradient-text">Maisons Intelligentes</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto" style={{ fontSize: "0.95rem", color: "var(--text-2)" }}>
            Nous intégrons la domotique dès la phase de plan architectural pour valoriser votre patrimoine immobilier.
          </p>
        </div>

        {/* Grille Interactive */}
        <div className="grid gap-8 lg:grid-cols-12 items-center">
          
          {/* Gauche : Menu cliquable */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {features.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFeature(idx)}
                className="w-full text-left p-6 rounded-2xl transition-all duration-300 border"
                style={{
                  background: activeFeature === idx ? "var(--surface-2)" : "transparent",
                  borderColor: activeFeature === idx ? "var(--accent)" : "var(--border)",
                  boxShadow: activeFeature === idx ? "0 0 25px -5px rgba(6,182,212,0.15)" : "none"
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 p-3 rounded-xl" style={{
                    background: activeFeature === idx ? "rgba(6,182,212,0.15)" : "var(--surface-2)",
                    color: activeFeature === idx ? "var(--accent)" : "var(--text-muted)"
                  }}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="display-text" style={{ fontSize: "1rem", fontWeight: 700 }}>{item.title}</h3>
                    <p className="mt-1" style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Droite : Visualisation Dynamique */}
          <div className="lg:col-span-7 card rounded-3xl p-8 min-h-[350px] flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" style={{ background: "rgba(6,182,212,0.08)" }} />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md" style={{
                background: "rgba(6,182,212,0.12)",
                border: "1px solid rgba(6,182,212,0.2)",
                color: "var(--accent)",
                fontSize: "0.72rem",
                fontWeight: 600,
                marginBottom: "1.5rem"
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                </svg>
                Fonctionnalité active
              </div>
              
              <h3 className="display-text text-2xl font-bold transition-all duration-300" style={{ marginBottom: "1rem" }}>
                {features[activeFeature].title}
              </h3>
              <p className="leading-relaxed max-w-xl" style={{ fontSize: "1rem", color: "var(--text-2)" }}>
                {features[activeFeature].description}
              </p>
            </div>

            {/* Statistique clé */}
            <div className="mt-8 pt-6 flex items-center justify-between flex-wrap gap-4" style={{ borderTop: "1px solid var(--border-2)" }}>
              <div>
                <span className="block uppercase font-mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Impact direct</span>
                <span className="display-text text-2xl font-black" style={{ color: "var(--accent-jade)" }}>{features[activeFeature].metric}</span>
              </div>
              <a href="#contact" className="btn btn-accent inline-flex items-center gap-2" style={{ padding: "0.75rem 1.25rem", fontSize: "0.875rem", fontWeight: 700 }}>
                Planifier mon projet
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
