'use client';

import { useState } from 'react';
import Image from 'next/image';
import { IconBuilding, IconWrench, IconZap, IconLock, IconHome, IconSmartphone, IconPhone, IconMail } from '../components/Icons';
import { SITE_CONFIG } from '../lib/site-config';
import SmartHouseSection from '../components/SmartHouseSection';
import { PricingSection } from '../components/PricingSection';
import { FAQSection } from '../components/FAQSection';
import ContactForm from '../components/ContactForm';

export default function SmartHousePage() {
  return (
    <div style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* NAV */}
      <header className="sticky top-0 z-50 nav-glass">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
          <a href="/" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
            <div className="overflow-hidden rounded-xl" style={{ boxShadow: "0 0 0 1.5px var(--border)" }}>
              <Image src="/ae.jpeg" alt="Aertheris" style={{ objectFit: "contain", padding: 3 }} width={40} height={40} priority />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.9rem", letterSpacing: "-0.03em", color: "var(--text)" }}>Aertheris</div>
              <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", lineHeight: 1.2 }}>Smart House Division</div>
            </div>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {[["Accueil","/"],["Services","#services"],["Tarifs","#tarifs"],["FAQ","#faq"],["Contact","#contact"]].map(([l,h])=>(
              <a key={l} href={h} className="nav-link">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="btn btn-accent" style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem" }}>
              Démarrer →
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        
        {/* HERO SMART HOUSE */}
        <section className="hero-bg relative py-16 sm:py-20 lg:py-28">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-8 right-[8%] h-72 w-72 rounded-full blur-3xl anim-float" style={{ background: "radial-gradient(circle,rgba(6,182,212,0.14),transparent 65%)" }} />
            <div className="absolute bottom-12 left-[4%] h-56 w-56 rounded-full blur-3xl anim-float delay-3" style={{ background: "radial-gradient(circle,rgba(242,214,117,0.12),transparent 65%)" }} />
          </div>
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 anim-once anim-fade">
                <span className="dot-ping" />
                <span className="pill pill-jade" style={{ fontSize: "0.72rem" }}>
                  Innovation BTP & Immo
                </span>
              </div>
              <h1 className="hero-h1 display-text mt-5 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl anim-once anim-slide-l">
                Maisons Intelligentes<br />
                <span className="gradient-text">Smart House</span>
              </h1>
              <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed anim-once anim-fade delay-2"
                style={{ color: "var(--text-2)", fontWeight: 300 }}>
                Concevons ensemble votre maison du futur : domotique intégrée, pilotage énergétique, sécurité connectée et confort automatisé.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3 anim-once anim-fade delay-3">
                <a href="#contact" className="btn btn-accent" style={{ padding: "0.85rem 1.6rem", fontSize: "0.9rem" }}>
                  Obtenir mon devis
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: 8 }}><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
                <a href="#services" className="btn btn-ghost" style={{ padding: "0.85rem 1.6rem", fontSize: "0.9rem" }}>
                  Découvrir nos services
                </a>
              </div>
            </div>
            <div className="hero-img-col lg:col-span-5 anim-once anim-scale delay-3">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-20" style={{ background: "var(--grad-brand)" }} />
                <div className="relative overflow-hidden rounded-3xl" style={{ boxShadow: "0 32px 64px rgba(11,42,111,0.20)", border: "1px solid var(--border)" }}>
                  <Image
                    src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=680&fit=crop"
                    alt="Maison intelligente équipée en domotique"
                    width={800}
                    height={680}
                    className="w-full h-auto"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(11,42,111,0.3) 0%,transparent 55%)" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SMART HOUSE FEATURES */}
        <SmartHouseSection />

        {/* SERVICES */}
        <section id="services" className="scroll-mt-24 py-20">
          <div className="text-center mb-12">
            <div className="section-label justify-center mb-3">Nos services</div>
            <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-fade">
              Solutions <span className="gradient-text">complètes</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Construction neuve", desc: "Villas et résidences avec intégration domotique dès la conception", icon: <IconBuilding width={24} height={24} /> },
              { title: "Rénovation intelligente", desc: "Modernisation de l'existant avec solutions sans fil", icon: <IconWrench width={24} height={24} /> },
              { title: "Gestion énergétique", desc: "Solaire hybride, optimisation consommation et pilotage à distance", icon: <IconZap width={24} height={24} /> },
              { title: "Sécurité avancée", desc: "Caméras IA, contrôle biométrique et alertes intelligentes", icon: <IconLock width={24} height={24} /> },
              { title: "Confort domotique", desc: "Éclairage scénarisé, climatisation et contrôle vocal", icon: <IconHome width={24} height={24} /> },
              { title: "Suivi de chantier", desc: "Application client 24/7 avec rapports et photos", icon: <IconSmartphone width={24} height={24} /> },
            ].map((item, idx) => (
              <div key={idx} className="card lift anim-once anim-scale" style={{ padding: "1.75rem", animationDelay: `${idx*80}ms` }}>
                <div className="icon-blob mb-4 flex items-center justify-center" style={{ color: "var(--primary)" }}>{item.icon}</div>
                <h3 className="display-text mb-2" style={{ fontSize: "1rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-2)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <PricingSection />

        {/* FAQ */}
        <FAQSection />

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-20">
          <div className="overflow-hidden rounded-2xl" style={{ background: "var(--surface)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xl)" }}>
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col justify-between" style={{ background: "var(--grad-brand)", padding: "clamp(1.5rem,4vw,3rem)" }}>
                <div>
                  <span className="pill" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.22)", fontSize: "0.72rem" }}>
                    Lancez votre projet
                  </span>
                  <h2 className="display-text text-white" style={{ fontSize: "clamp(1.5rem,3.5vw,2rem)", marginTop: "1.25rem", marginBottom: "0.75rem", lineHeight: 1.2 }}>
                    Prêt à construire votre maison intelligente ?
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                    Discutons de votre projet et créons ensemble une solution sur mesure.
                  </p>
                </div>
                <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  {[
                    { Icon: IconPhone, label: "WhatsApp", val: SITE_CONFIG.whatsappDisplay },
                    { Icon: IconMail, label: "Email", val: SITE_CONFIG.email },
                  ].map(({ Icon, label, val }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.875rem", background: "rgba(255,255,255,0.10)", padding: "0.75rem 1rem", borderRadius: 12, border: "1px solid rgba(255,255,255,0.14)" }}>
                      <Icon width={18} height={18} style={{ color: "#fff", flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: "0.65rem", fontWeight: 600, color: "rgba(255,255,255,0.55)", letterSpacing: "0.05em", textTransform: "uppercase" }}>{label}</div>
                        <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#fff" }}>{val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7" style={{ padding: "clamp(1.5rem,4vw,3rem)" }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-10" style={{ borderTop: "1px solid var(--border-2)" }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Image src="/ae.jpeg" alt="Aertheris" style={{ borderRadius: 10, objectFit: "contain", border: "1px solid var(--border)", padding: 2 }} width={34} height={34} />
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.88rem", letterSpacing: "-0.03em", color: "var(--text)" }}>Aertheris</div>
              <div style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>Smart House Division · Garoua, Cameroun</div>
            </div>
          </div>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
            {[["Accueil","/"],["Services","#services"],["Tarifs","#tarifs"],["FAQ","#faq"],["Contact","#contact"]].map(([l,h]) => (
              <a key={l} href={h} className="footer-link">{l}</a>
            ))}
          </nav>
          <div style={{ fontSize: "0.72rem", color: "var(--text-light)" }}>© 2026 Aertheris · Tous droits réservés.</div>
        </div>
      </footer>
    </div>
  );
}
