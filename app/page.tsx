"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import ContactForm from "./components/ContactForm";
import MobileNav from "./components/MobileNav";
import SmartHouseSection from "./components/SmartHouseSection";
import StrategicFooter from "./components/StrategicFooter";
import { IconHome, IconZap, IconRocket, IconShield, IconPhone, IconMail, IconTrendingUp, IconCpu } from "./components/Icons";
import { whatsappLink, SITE_CONFIG } from "./lib/site-config";
import PortfolioSection from "./components/PortfolioSection";

const engagementIcons: Record<string, React.ComponentType<{ width?: number; height?: number; style?: React.CSSProperties }>> = { IconShield, IconCpu, IconPhone, IconTrendingUp };

/* ─── DATA ─────────────────────────────────────────── */
// Les 3 fondations d'Aertheris : les briques qui rendent nos produits (comme Smart House) possibles.
const services = [
  { num: "01", badge: "Intelligence Artificielle", badgeType: "pill-gold",   title: "IA & automatisation",     desc: "Analyse de données, pilotage prédictif et automatisation intelligente des espaces et des process.", features: ["Automatisation & scoring", "Recommandations IA", "Dashboards temps réel"],           img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=500&fit=crop",     iconColor: "var(--accent-gold)" },
  { num: "02", badge: "Informatique & Digital",    badgeType: "pill-indigo", title: "Sites & outils sur-mesure", desc: "Design premium, performance et applications web pensées pour la performance de vos projets.",       features: ["Sites & applications web", "E-commerce avancé", "Générateur de devis IA"],           img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=500&fit=crop",    iconColor: "var(--accent)" },
  { num: "03", badge: "BTP & Immobilier",          badgeType: "pill-jade",   title: "Expertise terrain",        desc: "Une expertise du bâtiment et de l'immobilier qui ancre nos solutions dans la réalité du chantier.", features: ["Présentation 3D de projets", "Suivi chantier temps réel", "Configurateur immobilier"], img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=700&h=500&fit=crop", iconColor: "var(--accent-jade)" },
];

const engagements = [
  { icon: "IconShield",     title: "Garantie décennale",             desc: "Toutes nos constructions sont couvertes par une garantie décennale de 10 ans sur la structure." },
  { icon: "IconCpu",        title: "Expertise pluridisciplinaire",   desc: "IA, informatique, génie civil et architecture réunis dans une seule équipe, formée dans les meilleures écoles d'ingénieurs." },
  { icon: "IconPhone",      title: "Réactivité garantie",            desc: "Réponse garantie sous 2h sur WhatsApp, et un suivi transparent à chaque étape de votre projet." },
  { icon: "IconTrendingUp", title: "Pilotage transparent",           desc: "Dashboards, rapports d'avancement et indicateurs clairs pour suivre votre projet en toute confiance." },
];

const roadmapItems = [
  { title: "Maison intelligente",     desc: "Domotique, sécurité connectée et gestion énergétique — notre produit phare, disponible aujourd'hui.", status: "Live" },
  { title: "Entreprises & bureaux",   desc: "Adapter la même intelligence de pilotage aux espaces de travail professionnels.",                      status: "Prochaine étape" },
  { title: "Écoles & établissements", desc: "Sécurité, énergie et confort connectés pour les établissements scolaires.",                              status: "À venir" },
  { title: "Commerces & espaces publics", desc: "Étendre notre approche à tous les lieux de vie collectifs.",                                        status: "Vision long terme" },
];

const team = [
  { name: "Paul Wilfried Ramadang Tokam", role: "Co-fondateur — IA & Data Science",                    diploma: "Master Recherche, Data Science & IA · ENSPD",                      avatar: "PW", color: "rgba(6,182,212,0.1)",    textColor: "var(--accent)" },
  { name: "Jeremie Orian Nimti Amdji",    role: "Co-fondateur — Génie Civil & BTP",                    diploma: "Ingénieur de Conception, Génie Civil · ENSTP",                     avatar: "JO", color: "rgba(251,146,60,0.12)",  textColor: "var(--accent-coral)" },
  { name: "Doulan'ni Tizi Toumbarou",     role: "Co-fondateur — Architecture",                         diploma: "Architecte · ENSTP",                                               avatar: "DT", color: "rgba(11,42,111,0.10)",   textColor: "var(--primary)" },
  { name: "Hercule Nouartap Bale",        role: "Smart House & Systèmes Intelligents",  diploma: "Ingénieur de Conception, Génie des Systèmes Intelligents · ENSPD", avatar: "HN", color: "rgba(5,150,105,0.1)",    textColor: "var(--accent-jade)" },
  { name: "Jordan Njupuen Youssouffa",    role: "Ingénierie Logicielle",                diploma: "Master, Informatique Fondamentale · Univ. de Ngaoundéré",          avatar: "JN", color: "rgba(242,214,117,0.18)", textColor: "#92400E" },
];

const pricing = [
  { name: "Starter",    label: "Idéal pour démarrer", price: "150 000", unit: "FCFA", desc: "Une présence professionnelle rapide pour les indépendants et TPE.", features: ["Site vitrine jusqu'à 5 pages", "Design responsive mobile", "Formulaire de contact", "Intégration Google Maps", "Livraison sous 7 jours"], cta: "Démarrer",        highlighted: false, badge: null },
  { name: "Business",   label: "Le plus populaire",   price: "350 000", unit: "FCFA", desc: "La solution complète pour PME qui veulent générer des leads qualifiés.", features: ["Site jusqu'à 15 pages", "Optimisation SEO avancée", "Générateur de devis intégré", "Dashboard analytics", "Animations premium", "Support 3 mois inclus"], cta: "Choisir Business", highlighted: true,  badge: "Recommandé" },
  { name: "Sur mesure", label: "Projets complexes",   price: "Sur devis", unit: "", desc: "Applications web, outils IA, plateformes sectorielles BTP/Immo.",    features: ["Architecture sur mesure", "Intégrations API avancées", "IA & automatisation", "Formation équipe incluse", "Maintenance & évolution", "SLA garanti"], cta: "Nous contacter",  highlighted: false, badge: null },
];

const faqs = [
  { q: "Combien de temps pour livrer mon site ?",           a: "Un site Starter est livré en 7 jours ouvrables. Un site Business prend 2 à 4 semaines selon le contenu fourni. Pour les projets sur mesure, nous établissons ensemble un calendrier précis dès le brief." },
  { q: "Puis-je modifier mon site moi-même après livraison ?", a: "Oui. Tous nos sites intègrent un CMS simple d'utilisation. Nous vous formons gratuitement et vous pouvez modifier textes, images et pages sans toucher au code." },
  { q: "Travaillez-vous avec des clients hors Cameroun ?",  a: "Absolument. Nous accompagnons des clients dans toute l'Afrique centrale et francophone. Les projets se gèrent à distance avec des outils adaptés (Zoom, Notion, WhatsApp Business)." },
  { q: "Que comprend le support après livraison ?",         a: "Le plan Business inclut 3 mois de support (corrections, petites modifications). Au-delà, nous proposons des contrats de maintenance mensuelle à partir de 25 000 FCFA/mois." },
  { q: "Vous spécialisez-vous vraiment dans le BTP/Immo ?", a: "C'est notre terrain de prédilection. Nous avons conçu des outils dédiés : simulateurs de devis, portfolios chantiers, configurateurs 3D et plateformes de gestion locative. Nous parlons votre métier." },
  { q: "Comment se passe le paiement ?",                    a: "Nous demandons 50% d'acompte au démarrage, 50% à la livraison. Nous acceptons les virements bancaires, Orange Money, MTN Mobile Money et Wave." },
];

/* ─── RIPPLE BUTTON ─────────────────────────────────── */
function RippleBtn({ children, className, style, href, onClick }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; href?: string; onClick?: () => void }) {
  function handleClick(e: React.MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px`;
    el.appendChild(span);
    setTimeout(() => span.remove(), 600);
    onClick?.();
  }
  if (href) return <a href={href} className={className} style={style} onClick={handleClick as any}>{children}</a>;
  return <button className={className} style={style} onClick={handleClick as any}>{children}</button>;
}

/* ─── ANIMATED COUNTER ──────────────────────────────── */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      observer.disconnect();
      let start = 0;
      const step = target / 50;
      const timer = setInterval(() => {
        start = Math.min(start + step, target);
        setCount(Math.round(start));
        if (start >= target) clearInterval(timer);
      }, 30);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── FAQ ITEM ──────────────────────────────────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="card"
      style={{ padding: "1.25rem 1.5rem", cursor: "pointer", transition: "all 0.3s var(--ease-spring)" }}
      onClick={() => setOpen(!open)}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.92rem", letterSpacing: "-0.01em", color: "var(--text)" }}>{q}</span>
        <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: open ? "var(--grad-brand)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={open ? "white" : "var(--text-muted)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
      {open && (
        <p style={{ marginTop: "0.875rem", fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.7, paddingTop: "0.875rem", borderTop: "1px solid var(--border-2)" }}>
          {a}
        </p>
      )}
    </div>
  );
}

/* ─── CHECK ICON ────────────────────────────────────── */
function Check({ color = "var(--accent-jade)" }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

/* ─── PAGE ──────────────────────────────────────────── */
export default function Home() {

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)", overflowX: "hidden" }}>

      {/* ═══ NAVIGATION ═══ */}
      <header className="sticky top-0 z-50 nav-glass">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-3 lg:px-8">

          {/* Logo */}
          <a href="#top" className="flex items-center gap-3" style={{ textDecoration: "none" }}>
            <div className="overflow-hidden rounded-xl" style={{ boxShadow: "0 0 0 1.5px var(--border)" }}>
              <Image src="/ae.jpeg" alt="Aertheris" style={{ objectFit: "contain", padding: 3 }} width={40} height={40} priority />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.9rem", letterSpacing: "-0.03em", color: "var(--text)" }}>Aertheris</div>
              <div style={{ fontSize: "0.65rem", color: "var(--text-muted)", lineHeight: 1.2 }}>Tech & Infrastructure Studio</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 md:flex">
            {[["Services","#services"],["Tarifs","#tarifs"],["Équipe","#equipe"],["FAQ","#faq"],["Contact","#contact"]].map(([l,h])=>(
              <a key={l} href={h} className="nav-link">{l}</a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <MobileNav />
            <a href="#contact" className="btn btn-accent" style={{ padding: "0.55rem 1.1rem", fontSize: "0.8rem" }}>
              Démarrer →
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-7xl px-6 lg:px-8">

        {/* ═══ HERO ═══ */}
        <section className="hero-bg relative py-16 sm:py-20 lg:py-28">

          {/* Background orbs */}
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-8 right-[8%] h-72 w-72 rounded-full blur-3xl anim-float" style={{ background: "radial-gradient(circle,rgba(6,182,212,0.14),transparent 65%)" }} />
            <div className="absolute bottom-12 left-[4%] h-56 w-56 rounded-full blur-3xl anim-float delay-3" style={{ background: "radial-gradient(circle,rgba(242,214,117,0.12),transparent 65%)" }} />
          </div>

          <div className="relative grid items-center gap-10 lg:grid-cols-12">

            {/* ── Text column ── */}
            <div className="hero-text-col lg:col-span-7">

              {/* Badge */}
              <div className="flex flex-wrap items-center gap-2 anim-once anim-fade">
                <span className="dot-ping" />
                <span className="pill pill-jade" style={{ fontSize: "0.72rem" }}>
                  Disponible pour vos nouveaux projets
                </span>
                <span className="pill pill-smart inline-flex items-center gap-1.5" style={{ fontSize: "0.72rem" }}>
                  <IconHome width={14} height={14} /> Smart House disponible
                </span>
              </div>

              {/* Heading */}
              <h1 className="hero-h1 display-text mt-5 text-4xl sm:text-5xl lg:text-6xl xl:text-7xl anim-once anim-slide-l">
                L'IA et la technologie<br />
                au service du <span className="gradient-text">BTP & de l'immobilier</span><br />
                — et bientôt de tout le reste.
              </h1>

              {/* Sub */}
              <p className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed anim-once anim-fade delay-2"
                style={{ color: "var(--text-2)", fontWeight: 300 }}>
                Aertheris est une startup tech qui combine{" "}
                <strong style={{ fontWeight: 600, color: "var(--text)" }}>intelligence artificielle, informatique et expertise BTP/Immobilier</strong>{" "}
                pour construire les solutions de demain. Notre premier terrain de jeu : la maison intelligente.
              </p>

              {/* Smart House highlight */}
              <div className="smart-card mt-5 anim-once anim-fade delay-3" style={{ padding: "0.85rem 1.1rem", display: "flex", alignItems: "center", gap: "0.75rem", maxWidth: 420 }}>
                <div className="icon-blob flex items-center justify-center" style={{ width: 40, height: 40, borderRadius: 12, background: "var(--grad-brand)", color: "#fff", flexShrink: 0 }}>
                  <IconHome width={20} height={20} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.88rem", color: "var(--text)", letterSpacing: "-0.01em" }}>
                    Produit phare : Maison Intelligente
                  </div>
                  <div style={{ fontSize: "0.76rem", color: "var(--text-muted)", marginTop: 2 }}>
                    Conception Smart House · Domotique · Confort & Sécurité
                  </div>
                </div>
                <span className="pill pill-indigo" style={{ fontSize: "0.68rem", marginLeft: "auto", flexShrink: 0 }}>Nouveau</span>
              </div>

              {/* Trust pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2 anim-once anim-fade delay-3">
                {["Livraison en 7 jours", "Paiement Mobile Money", "Support en français"].map((t) => (
                  <span key={t} className="pill pill-dark" style={{ fontSize: "0.73rem" }}>
                    <Check color="var(--accent-jade)" />
                    {t}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3 anim-once anim-fade delay-4">
                <RippleBtn href="#contact" className="btn btn-accent" style={{ padding: "0.85rem 1.6rem", fontSize: "0.9rem" }}>
                  Obtenir mon devis gratuit
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </RippleBtn>
                <RippleBtn href="#portfolio" className="btn btn-ghost" style={{ padding: "0.85rem 1.6rem", fontSize: "0.9rem" }}>
                  Voir nos projets
                </RippleBtn>
              </div>

              {/* Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4 sm:flex sm:items-center sm:gap-6 anim-once anim-fade delay-5 stats-strip-wrap">
                {[
                  { val: 50, suffix: "+", label: "Clients satisfaits" },
                  { val: 98, suffix: "%", label: "Satisfaction" },
                  { val: 7,  suffix: "j", label: "Livraison moyenne" },
                ].map(({ val, suffix, label }, i) => (
                  <div key={i} className="flex items-center gap-2 sm:gap-6">
                    {i > 0 && <div className="stats-divider hidden sm:block" style={{ width: 1, height: 30, background: "var(--border)", flexShrink: 0 }} />}
                    <div>
                      <div className="display-text" style={{ fontSize: "clamp(1.5rem,4vw,2rem)", background: "var(--grad-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", color: "var(--primary)" }}>
                        <Counter target={val} suffix={suffix} />
                      </div>
                      <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 2 }}>{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Image column (hidden on mobile) ── */}
            <div className="hero-img-col lg:col-span-5 anim-once anim-scale delay-3">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-20" style={{ background: "var(--grad-brand)" }} />
                <div className="relative overflow-hidden rounded-3xl" style={{ boxShadow: "0 32px 64px rgba(11,42,111,0.20)", border: "1px solid var(--border)" }}>
                  <Image
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=680&fit=crop"
                    alt="Espace de travail digital d'une équipe Aertheris"
                    width={800}
                    height={680}
                    className="w-full h-auto"
                    style={{ display: "block", width: "100%", height: "auto" }}
                    priority
                    sizes="(min-width: 1024px) 40vw, 90vw"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(11,42,111,0.3) 0%,transparent 55%)" }} />
                </div>

                {/* Float card 1 */}
                <div className="hero-float-card absolute -bottom-5 -left-5 card anim-float delay-2"
                  style={{ padding: "13px 16px", boxShadow: "var(--shadow-lg)", background: "var(--surface)" }}>
                  <div className="flex items-center gap-3">
                    <div className="icon-blob" style={{ width: 38, height: 38, background: "rgba(6,182,212,0.12)" }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
                      </svg>
                    </div>
                    <div>
                      <div className="display-text" style={{ fontSize: "1.05rem", color: "var(--primary)" }}>+156%</div>
                      <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Conversions moyennes</div>
                    </div>
                  </div>
                </div>

                {/* Float card 2 */}
                <div className="hero-float-card absolute -top-4 -right-4 card anim-float delay-5"
                  style={{ padding: "9px 13px", boxShadow: "var(--shadow-md)", background: "var(--surface)" }}>
                  <div className="flex items-center gap-2">
                    <IconZap width={15} height={15} style={{ color: "var(--accent-gold)" }} />
                    <span style={{ fontSize: "0.72rem", fontWeight: 600, color: "var(--text)" }}>Livraison 7 jours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ PRODUIT PHARE : SMART HOUSE ═══ */}
        <section id="smart-house" className="scroll-mt-24 py-16">
          <div className="text-center mb-10">
            <div className="section-label justify-center mb-3">Produit phare</div>
            <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-fade">
              La <span className="gradient-text">maison intelligente</span>, aujourd'hui
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ fontSize: "0.9rem", color: "var(--text-2)" }}>
              Notre premier produit prouve notre approche : rendre un espace de vie intelligent, connecté et économe en énergie. Demain, la même intelligence pour vos bureaux, écoles et commerces.
            </p>
          </div>
          <SmartHouseSection />
          <div className="text-center mt-10">
            <RippleBtn href="/smart-house" className="btn btn-accent inline-flex items-center gap-2" style={{ padding: "0.85rem 1.8rem" }}>
              Découvrir Smart House
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </RippleBtn>
          </div>
        </section>

        {/* ═══ MARQUEE ═══ */}
        <div className="py-6 border-y" style={{ borderColor: "var(--border-2)" }}>
          <div className="marquee-wrap">
            <div className="marquee-inner">
              {[...Array(2)].flatMap((_,ri) =>
                ["Sites web premium","SEO avancé","BTP & Immobilier","Smart House","Applications IA","E-commerce","Générateur de devis","Design UI/UX","Performance web"].map((item,i) => (
                  <span key={`${ri}-${i}`} className="inline-flex items-center gap-3 px-5"
                    style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase" }}>
                    {item}
                    <span style={{ width: 3, height: 3, borderRadius: "50%", background: "var(--accent)", display: "inline-block", opacity: 0.5 }} />
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* ═══ VALUE PROPS ═══ */}
        <section className="py-20">
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 value-grid">
            {[
              { num:"01", icon:<IconZap width={22} height={22} />, title:"Expertise technique",  desc:"Architecture moderne, code optimisé, performance web et intégration IA. Nous maîtrisons les technologies de pointe pour des solutions évolutives.", color:"rgba(6,182,212,0.08)" },
              { num:"02", icon:<IconTrendingUp width={22} height={22} />, title:"Résultats mesurables", desc:"ROI tangible et conversion mesurable — +100% ciblé en 90 jours. Analytics intégrés et optimisation continue.",           color:"rgba(242,214,117,0.14)" },
              { num:"03", icon:<IconRocket width={22} height={22} />, title:"Innovation continue",  desc:"Veille technologique active, intégration IA/ML et solutions avant-gardistes pour rester compétitif.",      color:"rgba(5,150,105,0.08)" },
              { num:"04", icon:<IconShield width={22} height={22} />, title:"Support dédié",        desc:"Accompagnement personnalisé de A à Z, formation équipe, maintenance proactive et SLA garanti.",     color:"rgba(251,146,60,0.10)" },
            ].map((item,idx) => (
              <div key={idx} className="card grad-border card-tilt anim-once anim-scale" style={{ padding: "1.75rem", animationDelay: `${idx*80}ms` }}>
                <div className="flex items-center justify-between mb-5">
                  <div className="icon-blob" style={{ background: item.color, color: "var(--primary)" }}>{item.icon}</div>
                  <span className="section-num">{item.num}</span>
                </div>
                <h3 className="display-text mb-2" style={{ fontSize: "1rem" }}>{item.title}</h3>
                <p style={{ fontSize: "0.85rem", lineHeight: 1.65, color: "var(--text-2)" }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ TECH STACK ═══ */}
        <section className="pb-16">
          <div className="section-label justify-center mb-5">Notre stack technologique</div>
          <div className="text-center mb-8">
            <p style={{ fontSize: "0.9rem", color: "var(--text-2)", maxWidth: "600px", margin: "0 auto" }}>
              Nous combinons expertise digitale et technologies de construction pour créer des solutions intelligentes et durables.
            </p>
          </div>
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[
              {
                title: "Frontend & UI",
                technologies: ["Next.js 14", "React 18", "Vue.js", "React Native", "TypeScript", "Tailwind CSS", "Framer Motion"],
                desc: "Interfaces réactives et performantes avec SSR/SSG pour un SEO optimal et applications mobiles",
                color: "rgba(6,182,212,0.1)"
              },
              {
                title: "Backend & Data",
                technologies: ["Node.js", "Laravel", "MongoDB", "MySQL", "Prisma ORM", "PostgreSQL"],
                desc: "Architecture scalable, APIs REST/GraphQL et gestion de données robuste",
                color: "rgba(5,150,105,0.1)"
              },
              {
                title: "CAO/DAO & 3D",
                technologies: ["ArchiCAD", "AutoCAD", "Lumion", "SketchUp", "Revit"],
                desc: "Conception architecturale, plans 2D/3D et rendus photoréalistes",
                color: "rgba(251,146,60,0.1)"
              },
              {
                title: "Domotique & IoT",
                technologies: ["Zigbee", "MQTT", "LoRaWAN", "KNX", "Home Assistant"],
                desc: "Protocoles de communication sans fil, contrôle centralisé et interopérabilité",
                color: "rgba(139,92,246,0.1)"
              },
              {
                title: "Construction & Énergie",
                technologies: ["Béton armé", "Solaire hybride", "VMC double flux", "Isolation RT2012", "Domotique câblée"],
                desc: "Matériaux durables, efficacité énergétique et conformité aux normes BTP",
                color: "rgba(236,72,153,0.1)"
              }
            ].map((category, idx) => (
              <div key={idx} className="card" style={{ padding: "1.5rem", background: "var(--surface)", border: "1px solid var(--border)" }}>
                <h3 className="display-text mb-3" style={{ fontSize: "1rem", color: "var(--text)" }}>{category.title}</h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-2)", marginBottom: "1rem", lineHeight: 1.6 }}>{category.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map(tech => (
                    <span key={tech} className="pill pill-dark" style={{ fontSize: "0.72rem", padding: "0.3rem 0.7rem", background: category.color }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ NOS FONDATIONS ═══ */}
        <section id="services" className="scroll-mt-24 py-20">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <div className="section-label mb-3">Nos fondations</div>
              <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-slide-l">
                Trois piliers,<br /><span className="gradient-text">une seule ambition</span>
              </h2>
            </div>
            <p className="hidden lg:block max-w-xs" style={{ fontSize: "0.9rem", color: "var(--text-2)" }}>
              L'intelligence artificielle, l'informatique et l'expertise BTP/Immobilier : les briques qui rendent nos produits, comme Smart House, possibles.
            </p>
          </div>

          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 services-grid">
            {services.map((svc,idx) => (
              <div key={idx} className="card lift anim-once anim-scale" style={{ overflow: "hidden", animationDelay: `${idx*100}ms` }}>
                <div className="svc-img-wrap relative" style={{ aspectRatio: "16/10" }}>
                  <Image
                    src={svc.img}
                    alt={`Illustration du service : ${svc.title}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 90vw"
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom,transparent 40%,rgba(11,42,111,0.6))" }} />
                  <span className="absolute top-3 left-3"><span className={`pill ${svc.badgeType}`}>{svc.badge}</span></span>
                  <span className="absolute bottom-3 right-3 display-text font-black opacity-20"
                    style={{ fontSize: "3rem", lineHeight: 1, color: "#fff" }}>{svc.num}</span>
                </div>
                <div style={{ padding: "1.5rem" }}>
                  <h3 className="display-text mb-2" style={{ fontSize: "1.1rem" }}>{svc.title}</h3>
                  <p style={{ fontSize: "0.85rem", lineHeight: 1.65, color: "var(--text-2)", marginBottom: "1rem" }}>{svc.desc}</p>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {svc.features.map((f,i) => (
                      <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        <Check color={svc.iconColor} />{f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ STATS BAND ═══ */}
        <section className="rounded-2xl" style={{ background: "var(--grad-brand)", padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,4vw,3rem)" }}>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center stats-band-grid">
            {[
              { n:"50+", label:"Clients satisfaits" },
              { n:"98%", label:"Satisfaction" },
              { n:"156+",label:"Projets livrés" },
              { n:"24/7",label:"Support dédié" },
            ].map(({ n, label },i) => (
              <div key={i} className="anim-once anim-fade" style={{ animationDelay: `${i*80}ms` }}>
                <div className="display-text stats-band-text" style={{ fontSize: "clamp(2rem,5vw,3rem)", letterSpacing: "-0.04em", color: "#fff" }}>{n}</div>
                <div style={{ marginTop: 4, fontSize: "0.82rem", color: "rgba(255,255,255,0.72)" }}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ PRICING ═══ */}
        <section id="tarifs" className="scroll-mt-24 py-20">
          <div className="text-center mb-12">
            <div className="section-label justify-center mb-3">Transparence tarifaire</div>
            <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-fade">
              Des tarifs <span className="gradient-text">clairs et accessibles</span>
            </h2>
            <p className="mt-3 max-w-xl mx-auto" style={{ fontSize: "0.9rem", color: "var(--text-2)" }}>
              Pas de surprise. Tout défini dès le départ. Paiement possible en Mobile Money.
            </p>
          </div>

          {/* Pricing Web */}
          <div className="mb-16">
            <h3 className="display-text mb-6 text-center" style={{ fontSize: "1.25rem", color: "var(--accent)" }}>Services Web</h3>
            <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-start pricing-grid">
              {pricing.map((plan,idx) => (
                <div key={idx} className="relative card anim-once anim-scale" style={{ padding: "1.75rem", animationDelay: `${idx*100}ms`, border: plan.highlighted ? "2px solid var(--accent)" : undefined, boxShadow: plan.highlighted ? "0 0 0 5px rgba(6,182,212,0.08),var(--shadow-lg)" : undefined }}>
                  {plan.badge && (
                    <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)" }}>
                      <span style={{ background: "var(--grad-brand)", color: "#fff", fontSize: "0.7rem", fontWeight: 700, padding: "0.28rem 0.9rem", borderRadius: 99, whiteSpace: "nowrap", display: "inline-block" }}>{plan.badge}</span>
                    </div>
                  )}
                  <h3 className="display-text" style={{ fontSize: "1.25rem", marginBottom: 2 }}>{plan.name}</h3>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "0.75rem" }}>{plan.label}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: "0.625rem" }}>
                    <span className="display-text" style={{ fontSize: "1.75rem", letterSpacing: "-0.04em", color: plan.highlighted ? "var(--accent)" : "var(--text)" }}>{plan.price}</span>
                    {plan.unit && <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{plan.unit}</span>}
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-2)", marginBottom: "1.25rem" }}>{plan.desc}</p>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "1.5rem" }}>
                    {plan.features.map((f,i) => (
                      <li key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.85rem", color: "var(--text-muted)" }}>
                        <Check color={plan.highlighted ? "var(--accent)" : "var(--accent-jade)"} />{f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`https://wa.me/237690161168?text=${encodeURIComponent(`Bonjour, je suis intéressé par le plan ${plan.name} (${plan.label}). Je souhaite obtenir un devis officiel.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${plan.highlighted ? "btn-accent" : "btn-ghost"}`}
                    style={{ padding: "0.75rem", width: "100%", justifyContent: "center", display: "flex", textDecoration: "none" }}
                  >
                    {plan.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Smart House */}
          <div>
            <h3 className="display-text mb-6 text-center" style={{ fontSize: "1.25rem", color: "var(--accent-jade)" }}>Smart House & Immobilier</h3>
            <div className="grid gap-5 md:grid-cols-2 max-w-4xl mx-auto sh-pricing-grid">
              {[
                { name: "Villa Smart Essential", price: "Sur Devis", tagline: "Idéal pour les résidences privées", features: ["Plans architecturaux 2D/3D complets", "Suivi de chantier BTP standard", "Réseau domotique de base", "Assistance administrative", "Garantie décennale"], cta: "Estimer mon projet", popular: false, whatsappMsg: "Bonjour, je suis intéressé par le pack Villa Smart Essential pour une résidence privée." },
                { name: "Premium Smart Estate", price: "Sur Devis", tagline: "Conçu pour les villas de standing & promoteurs", features: ["Tout le pack Essential inclus", "Système domotique complet", "Intégration énergies renouvelables", "Matériaux haut de gamme", "Suivi 24/7 via app", "Accompagnement revente"], cta: "Lancer l'étude", popular: true, whatsappMsg: "Bonjour, je suis intéressé par le pack Premium Smart Estate pour une villa de standing." },
              ].map((plan, idx) => (
                <div key={idx} className={`p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${!plan.popular ? "sh-card-regular" : ""}`} style={{ background: plan.popular ? "var(--surface-2)" : "var(--surface)", borderColor: plan.popular ? "var(--accent-jade)" : "var(--border)", boxShadow: plan.popular ? "0 0 30px -10px rgba(5,150,105,0.15)" : "var(--shadow-sm)", position: "relative" }}>
                  {plan.popular && (
                    <span style={{ position: "absolute", top: -12, right: 24, background: "var(--accent-jade)", color: "#fff", fontSize: "0.65rem", fontWeight: 800, padding: "0.3rem 0.75rem", borderRadius: 99, textTransform: "uppercase", letterSpacing: "0.05em" }}>
                      Recommandé
                    </span>
                  )}
                  <div>
                    <h3 className="display-text" style={{ fontSize: "1.25rem", fontWeight: 700 }}>{plan.name}</h3>
                    <p className="mt-1" style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{plan.tagline}</p>
                    <div className="my-6">
                      <span className="display-text" style={{ fontSize: "2rem", fontWeight: 800 }}>{plan.price}</span>
                    </div>
                    <ul style={{ display: "flex", flexDirection: "column", gap: 12, borderTop: "1px solid var(--border-2)", paddingTop: "1.5rem" }}>
                      {plan.features.map((feature, i) => (
                        <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: "0.875rem", color: "var(--text-2)" }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={`https://wa.me/237690161168?text=${encodeURIComponent(plan.whatsappMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full mt-8 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${plan.popular ? 'btn btn-accent' : 'btn btn-ghost'}`}
                    style={{ background: plan.popular ? "var(--accent-jade)" : undefined }}
                  >
                    {plan.cta}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              ))}
            </div>
          </div>

          <p className="text-center mt-8" style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            Tous les prix HT · Acompte 50% au démarrage · Orange Money, MTN MoMo, Wave, virement
          </p>
        </section>
 {/* ═══ PORTFOLIO ═══ */}
        <PortfolioSection />
        {/* ═══ INNOVATION ═══ */}
        <section id="innovation" className="scroll-mt-24 py-20 rounded-2xl section-bleed" style={{ background: "var(--surface-2)" }}>
          <div className="grid gap-12 lg:grid-cols-12 innov-grid">
            <div className="lg:col-span-5">
              <div className="section-label mb-3">Notre vision</div>
              <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-slide-l">
                Aujourd'hui la maison,<br /><span className="gradient-text">demain le reste</span>
              </h2>
              <p className="mt-3" style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--text-2)" }}>
                Nous commençons par rendre la maison intelligente. Notre ambition : appliquer la même approche aux entreprises, écoles et commerces — pour que chaque espace devienne plus intelligent, plus économe, plus connecté.
              </p>
              <div className="card mt-6" style={{ padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: "0.875rem" }}>
                <div className="icon-blob" style={{ background: "var(--grad-brand)", flexShrink: 0, width: 42, height: 42 }}>
                  <IconHome width={20} height={20} style={{ color: "#fff" }} />
                </div>
                <div>
                  <div style={{ fontSize: "0.85rem", fontWeight: 700 }}>Déjà disponible</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Smart House — maisons intelligentes clé en main</div>
                </div>
                <span className="pill pill-jade" style={{ marginLeft: "auto", flexShrink: 0, fontSize: "0.68rem" }}>Live</span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2 roadmap-grid">
                {roadmapItems.map((item,idx) => (
                  <div key={idx} className="card lift anim-once anim-scale" style={{ padding: "1.25rem", animationDelay: `${idx*80}ms` }}>
                    <span className="section-num">{item.status}</span>
                    <h3 className="display-text mt-3 mb-1.5" style={{ fontSize: "0.95rem" }}>{item.title}</h3>
                    <p style={{ fontSize: "0.82rem", lineHeight: 1.6, color: "var(--text-muted)" }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ TEAM ═══ */}
        <section id="equipe" className="scroll-mt-24 py-20">
          <div className="text-center mb-12">
            <div className="section-label justify-center mb-3">L'équipe</div>
            <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-fade">
              Des <span className="gradient-text">experts passionnés</span>
            </h2>
            <p className="mt-3 max-w-lg mx-auto" style={{ fontSize: "0.9rem", color: "var(--text-2)" }}>
              3 co-fondateurs, une idée commune : ingénierie, architecture et technologie réunies.
            </p>
          </div>

          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 team-grid">
            {team.map((member,idx) => (
              <div key={idx} className="card lift text-center anim-once anim-scale" style={{ padding: "1.25rem", animationDelay: `${idx*80}ms` }}>
                <div style={{ width: 58, height: 58, borderRadius: "50%", background: member.color, border: `2px solid ${member.textColor}44`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 0.875rem", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", color: member.textColor, flexShrink: 0 }}>
                  {member.avatar}
                </div>
                <h3 className="display-text team-member-name" style={{ fontSize: "0.85rem", marginBottom: 4, lineHeight: 1.3 }}>{member.name}</h3>
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: member.textColor, overflowWrap: "break-word" }}>{member.role}</p>
                <div style={{ height: 2, width: 24, borderRadius: 99, background: "var(--grad-brand)", margin: "0.625rem auto" }} />
                <p className="team-member-diploma">{member.diploma}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl text-center anim-once anim-fade" style={{ background: "var(--grad-subtle)", border: "1px solid var(--border)", padding: "1.1rem" }}>
            <p style={{ fontSize: "0.85rem", color: "var(--text-2)" }}>
              🌍 Équipe 100% africaine · Basée à Garoua, Cameroun · Toute l'Afrique francophone
            </p>
          </div>
        </section>

        {/* ═══ ENGAGEMENTS ═══ */}
        <section className="py-20">
          <div className="text-center mb-12">
            <div className="section-label justify-center mb-3">Nos engagements</div>
            <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-fade">Pourquoi nous faire confiance</h2>
            <p className="mt-3 max-w-lg mx-auto" style={{ fontSize: "0.9rem", color: "var(--text-2)" }}>
              Une jeune équipe, mais des engagements clairs et vérifiables dès le premier projet.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {engagements.map((e,idx) => {
              const Icon = engagementIcons[e.icon];
              return (
                <div key={idx} className="card lift anim-once anim-scale" style={{ padding: "1.75rem", animationDelay: `${idx*100}ms` }}>
                  <div className="icon-blob" style={{ background: "var(--grad-brand)", width: 44, height: 44, marginBottom: "1rem" }}>
                    <Icon width={20} height={20} style={{ color: "#fff" }} />
                  </div>
                  <h3 className="display-text" style={{ fontSize: "0.95rem", marginBottom: 6 }}>{e.title}</h3>
                  <p style={{ fontSize: "0.82rem", lineHeight: 1.65, color: "var(--text-2)" }}>{e.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ═══ FAQ ═══ */}
        <section id="faq" className="scroll-mt-24 py-20 rounded-2xl section-bleed" style={{ background: "var(--surface-2)" }}>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="section-label mb-3">FAQ</div>
              <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-slide-l">
                Vos questions,<br /><span className="gradient-text">nos réponses</span>
              </h2>
              <p className="mt-3" style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--text-2)" }}>
                Une question non listée ? Réponse garantie sur WhatsApp en moins de 2h.
              </p>
              <RippleBtn href={whatsappLink()} className="btn btn-accent mt-5 inline-flex items-center gap-2" style={{ padding: "0.75rem 1.4rem" }}>
                <IconPhone width={16} height={16} /> WhatsApp
              </RippleBtn>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-3">
              {/* FAQ Web */}
              <div className="mb-4">
                <h3 className="display-text mb-3" style={{ fontSize: "1rem", color: "var(--accent)" }}>IA, Informatique & BTP/Immo</h3>
                {faqs.slice(0, 3).map((faq,idx) => <FaqItem key={idx} q={faq.q} a={faq.a} />)}
              </div>
              {/* FAQ Smart House */}
              <div>
                <h3 className="display-text mb-3" style={{ fontSize: "1rem", color: "var(--accent-jade)" }}>Smart House & Immobilier</h3>
                {[
                  { q: "Intégrez-vous la domotique sur des maisons déjà construites ?", a: "Oui, nous pouvons adapter nos solutions domotiques en rénovation (sans fil via protocoles sécurisés)." },
                  { q: "Quelles garanties offrez-vous sur vos constructions ?", a: "Toutes nos constructions sont couvertes par une garantie décennale (10 ans) sur la structure." },
                ].map((faq,idx) => <FaqItem key={`sh-${idx}`} q={faq.q} a={faq.a} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="scroll-mt-24 py-20">
          <div className="overflow-hidden rounded-2xl" style={{ background: "var(--surface)", border: "1px solid var(--border)", boxShadow: "var(--shadow-xl)" }}>
            <div className="grid lg:grid-cols-12 contact-grid">

              {/* Left — gradient panel */}
              <div className="lg:col-span-5 flex flex-col justify-between" style={{ background: "var(--grad-brand)", padding: "clamp(1.5rem,4vw,3rem)" }}>
                <div>
                  <span className="pill" style={{ background: "rgba(255,255,255,0.15)", color: "#fff", border: "1px solid rgba(255,255,255,0.22)", fontSize: "0.72rem" }}>
                    Lancez votre projet
                  </span>
                  <h2 className="display-text text-white" style={{ fontSize: "clamp(1.5rem,3.5vw,2rem)", marginTop: "1.25rem", marginBottom: "0.75rem", lineHeight: 1.2 }}>
                    Prêt à transformer votre présence digitale ?
                  </h2>
                  <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                    Discutons de vos objectifs et créons ensemble une solution sur mesure qui génère de vrais résultats.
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

              {/* Right — form */}
              <div className="lg:col-span-7" style={{ padding: "clamp(1.5rem,4vw,3rem)" }}>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* ═══ FOOTER ═══ */}
        <StrategicFooter />
      </main>
    </div>
  );
}