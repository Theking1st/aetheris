"use client";
import { useState } from "react";
import ContactForm from "./components/ContactForm";

const services = [
  { num: "01", badge: "Sites web", badgeType: "pill-indigo", title: "Création sur mesure", desc: "Design premium, performance SEO et évolutivité garantie pour propulser votre présence en ligne.", features: ["Vitrines & portfolios", "E-commerce avancé", "Applications web PWA"], img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=500&fit=crop", iconColor: "var(--accent)" },
  { num: "02", badge: "BTP & Immobilier", badgeType: "pill-jade", title: "Solutions sectorielles", desc: "Des outils spécifiques conçus pour les professionnels du bâtiment et de la promotion immobilière.", features: ["Présentation 3D de projets", "Générateur de devis IA", "Suivi chantier temps réel"], img: "https://www.lopinion.ma/photo/art/grande/59512627-43717637.jpg?v=1634120511", iconColor: "var(--accent-jade)" },
  { num: "03", badge: "Outils IA", badgeType: "pill-gold", title: "Innovation digitale", desc: "Automatisation intelligente et tableaux de bord analytiques pour décupler votre productivité.", features: ["Analyse prédictive", "Recommandations IA", "Dashboards temps réel"], img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&h=500&fit=crop", iconColor: "var(--accent-gold)" },
];

const portfolio = [
  { name: "Atlas Rénovation", type: "BTP · Site vitrine", tag: "+80% conversions", desc: "Mise en avant des chantiers, avant/après, zones d'intervention et parcours devis optimisé." },
  { name: "ImmoClair Pro", type: "Immobilier · Plateforme", tag: "Acheteurs & vendeurs", desc: "Plateforme immobilière qui met en relation acheteurs et vendeurs pour maisons et terrains : annonces, recherche/filtres, fiches biens et prise de contact." },
  { name: "Nova Services Pro", type: "Services · Corporate", tag: "+120% trafic", desc: "Discours clarifié, preuves sociales, FAQ complète et formulaire orienté besoins." },
  { name: "BâtiDevis", type: "BTP · MVP outil", tag: "Qualification leads", desc: "Simulateur intelligent, collecte projet, export devis PDF et prise de contact qualifiée." },
];

const testimonials = [
  { name: "Marc L.", role: "Dirigeant · Rénovation", text: "On voulait un site sérieux qui génère des demandes utiles. Résultat : +150% de leads qualifiés. Le process était d'une clarté exceptionnelle." },
  { name: "Claire D.", role: "Responsable · Immobilier", text: "Le nouveau site a renforcé notre image immédiatement. Les visiteurs comprennent mieux nos services et passent à l'action facilement." },
  { name: "Nicolas R.", role: "Fondateur · Services", text: "Une refonte qui va bien au-delà du graphisme. Message clarifié, crédibilité boostée, leads mieux qualifiés. Très professionnel." },
];

const roadmapItems = [
  { title: "Data & analyse métier", desc: "KPI avancés, analyse des demandes, suivi des conversions en temps réel", status: "Q2 2025" },
  { title: "Estimation progressive", desc: "Amélioration continue du générateur de devis propulsé par l'IA", status: "Q3 2025" },
  { title: "Automatisation leads", desc: "Pré-qualification automatique, recommandations personnalisées, scoring", status: "Q4 2025" },
  { title: "Habitat connecté", desc: "IoT, pilotage énergétique, confort et sécurité pour l'immobilier de demain", status: "2026" },
];

const team = [
  { name: "Fondateur & CEO", role: "Stratégie & Vision", avatar: "F", color: "rgba(79,70,229,0.1)", textColor: "var(--accent)" },
  { name: "Lead Developer", role: "Architecture & Front-end", avatar: "D", color: "rgba(5,150,105,0.1)", textColor: "var(--accent-jade)" },
  { name: "Designer UI/UX", role: "Expérience utilisateur", avatar: "U", color: "rgba(245,158,11,0.1)", textColor: "var(--accent-gold)" },
  { name: "Spécialiste BTP/Immo", role: "Expertise sectorielle", avatar: "S", color: "rgba(239,68,68,0.1)", textColor: "var(--accent-coral)" },
];

const pricing = [
  { name: "Starter", label: "Idéal pour démarrer", price: "150 000", unit: "FCFA", desc: "Une présence professionnelle rapide pour les indépendants et TPE.", features: ["Site vitrine jusqu'à 5 pages", "Design responsive mobile", "Formulaire de contact", "Intégration Google Maps", "Livraison sous 7 jours"], cta: "Démarrer", highlighted: false, badge: null },
  { name: "Business", label: "Le plus populaire", price: "350 000", unit: "FCFA", desc: "La solution complète pour PME qui veulent générer des leads qualifiés.", features: ["Site jusqu'à 15 pages", "Optimisation SEO avancée", "Générateur de devis intégré", "Dashboard analytics", "Animations premium", "Support 3 mois inclus"], cta: "Choisir Business", highlighted: true, badge: "Recommandé" },
  { name: "Sur mesure", label: "Projets complexes", price: "Sur devis", unit: "", desc: "Applications web, outils IA, plateformes sectorielles BTP/Immo.", features: ["Architecture sur mesure", "Intégrations API avancées", "IA & automatisation", "Formation équipe incluse", "Maintenance & évolution", "SLA garanti"], cta: "Nous contacter", highlighted: false, badge: null },
];

const faqs = [
  { q: "Combien de temps pour livrer mon site ?", a: "Un site Starter est livré en 7 jours ouvrables. Un site Business prend 2 à 4 semaines selon le contenu fourni. Pour les projets sur mesure, nous établissons ensemble un calendrier précis dès le brief." },
  { q: "Puis-je modifier mon site moi-même après livraison ?", a: "Oui. Tous nos sites intègrent un CMS simple d'utilisation. Nous vous formons gratuitement et vous pouvez modifier textes, images et pages sans toucher au code." },
  { q: "Travaillez-vous avec des clients hors Cameroun ?", a: "Absolument. Nous accompagnons des clients dans toute l'Afrique centrale et francophone. Les projets se gèrent à distance avec des outils adaptés (Zoom, Notion, WhatsApp Business)." },
  { q: "Que comprend le support après livraison ?", a: "Le plan Business inclut 3 mois de support (corrections, petites modifications). Au-delà, nous proposons des contrats de maintenance mensuelle à partir de 25 000 FCFA/mois." },
  { q: "Vous spécialisez-vous vraiment dans le BTP/Immo ?", a: "C'est notre terrain de prédilection. Nous avons conçu des outils dédiés : simulateurs de devis, portfolios chantiers, configurateurs 3D et plateformes de gestion locative. Nous parlons votre métier." },
  { q: "Comment se passe le paiement ?", a: "Nous demandons 50% d'acompte au démarrage, 50% à la livraison. Nous acceptons les virements bancaires, Orange Money, MTN Mobile Money et Wave." },
];

const techStack = ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "MySQL", "Figma", "OpenAI", "Stripe", "Prisma"];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card" style={{ padding: "1.25rem 1.5rem", cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.01em" }}>{q}</span>
        <div style={{ width: 28, height: 28, borderRadius: "50%", flexShrink: 0, background: open ? "var(--grad-brand)" : "var(--surface-2)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={open ? "white" : "var(--text-muted)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
      {open && <p style={{ marginTop: "1rem", fontSize: "0.88rem", color: "var(--text-2)", lineHeight: 1.7, paddingTop: "1rem", borderTop: "1px solid var(--border-2)" }}>{a}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ background: "var(--bg)", color: "var(--text)" }}>
      {/* NAV */}
      <header className="sticky top-0 z-50 nav-glass">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <div className="relative overflow-hidden rounded-xl" style={{ boxShadow: "0 0 0 1.5px var(--border)" }}>
              <img src="/ae.jpeg" alt="Aertheris" className="h-10 w-10 object-contain p-1" width={40} height={40} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "0.9rem", letterSpacing: "-0.03em" }}>Aertheris</div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Tech & Infrastructure Studio</div>
            </div>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {[["Services","#services"],["Tarifs","#tarifs"],["Équipe","#equipe"],["FAQ","#faq"],["Contact","#contact"]].map(([l,h])=>(
              <a key={l} href={h} className="nav-link">{l}</a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a href="#tarifs" className="hidden btn btn-ghost sm:inline-flex" style={{ padding: "0.6rem 1.25rem", fontSize: "0.8rem" }}>Nos tarifs</a>
            <a href="#contact" className="btn btn-primary" style={{ padding: "0.6rem 1.25rem", fontSize: "0.8rem" }}>Démarrer →</a>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto w-full max-w-7xl px-6 lg:px-8">

        {/* HERO */}
        <section className="hero-bg relative py-20 lg:py-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-8 right-[8%] h-80 w-80 rounded-full blur-3xl anim-float" style={{ background: "radial-gradient(circle, rgba(79,70,229,0.12), transparent 70%)" }} />
            <div className="absolute bottom-16 left-[4%] h-64 w-64 rounded-full blur-3xl anim-float delay-3" style={{ background: "radial-gradient(circle, rgba(245,158,11,0.10), transparent 70%)" }} />
          </div>
          <div className="relative grid items-center gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3"><span className="dot-ping" /><span className="pill pill-jade" style={{ fontSize: "0.72rem" }}>Disponible pour nouveaux projets</span></div>
              <h1 className="display-text mt-6 text-5xl sm:text-6xl lg:text-7xl anim-once anim-slide-l">
                Votre Startup<br /><span className="gradient-text">qui signe des contrats</span><br />— pas juste une vitrine.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed anim-once anim-fade delay-2" style={{ color: "var(--text-2)", fontWeight: 300 }}>
                Nous concevons des sites web et outils digitaux pensés pour les pros du BTP et de l'immobilier en Afrique centrale — avec un objectif :{" "}
                <strong style={{ fontWeight: 600, color: "var(--text)" }}>générer des leads qualifiés, pas juste du trafic.</strong>
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 anim-once anim-fade delay-3">
                {["Livraison en 7 jours", "Paiement Mobile Money", "Support en français"].map((t) => (
                  <span key={t} className="pill pill-dark" style={{ fontSize: "0.75rem" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-4 anim-once anim-fade delay-4">
                <a href="#contact" className="btn btn-accent" style={{ padding: "0.85rem 1.75rem", fontSize: "0.9rem" }}>
                  Obtenir mon devis gratuit
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                </a>
                <a href="#portfolio" className="btn btn-ghost" style={{ padding: "0.85rem 1.75rem", fontSize: "0.9rem" }}>Voir nos projets</a>
              </div>
              <div className="mt-12 flex items-center gap-8 anim-once anim-fade delay-5">
                {[["50+","Clients satisfaits"],["98%","Satisfaction"],["7j","Livraison moyenne"]].map(([n,l],i)=>(
                  <div key={i} className="flex items-center gap-8">
                    {i>0&&<div style={{width:1,height:32,background:"var(--border)"}}/>}
                    <div>
                      <div className="display-text text-3xl" style={{background:"var(--grad-brand)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{n}</div>
                      <div className="text-xs mt-0.5" style={{color:"var(--text-muted)"}}>{l}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 anim-once anim-scale delay-3">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl blur-2xl opacity-25" style={{ background: "var(--grad-brand)" }} />
                <div className="relative overflow-hidden rounded-3xl" style={{ boxShadow: "0 32px 64px rgba(15,15,35,0.18)", border: "1px solid var(--border)" }}>
                  <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=680&fit=crop" alt="workspace" className="w-full h-auto" style={{ display: "block" }} />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(15,15,35,0.35) 0%, transparent 50%)" }} />
                </div>
                <div className="absolute -bottom-5 -left-5 card anim-float delay-2" style={{ padding: "14px 18px", boxShadow: "var(--shadow-lg)", background: "rgba(255,255,255,0.95)" }}>
                  <div className="flex items-center gap-3">
                    <div className="icon-blob" style={{ background: "rgba(79,70,229,0.1)" }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
                    </div>
                    <div><div className="display-text" style={{ fontSize: "1.1rem", color: "var(--accent)" }}>+156%</div><div className="text-xs" style={{ color: "var(--text-muted)" }}>Conversions moyennes</div></div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 card anim-float delay-5" style={{ padding: "10px 14px", boxShadow: "var(--shadow-md)", background: "rgba(255,255,255,0.95)" }}>
                  <div className="flex items-center gap-2"><span style={{ fontSize: "0.9rem" }}>⚡</span><span style={{ fontSize: "0.75rem", fontWeight: 600 }}>Livraison 7 jours</span></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="py-8 border-y" style={{ borderColor: "var(--border-2)" }}>
          <div className="marquee-wrap"><div className="marquee-inner">
            {[...Array(2)].flatMap((_,ri)=>["Sites web premium","SEO avancé","BTP & Immobilier","Applications IA","E-commerce","Générateur de devis","Design UI/UX","Performance web"].map((item,i)=>(
              <span key={`${ri}-${i}`} className="inline-flex items-center gap-4 px-6" style={{color:"var(--text-muted)",fontSize:"0.82rem",fontWeight:500,letterSpacing:"0.06em",textTransform:"uppercase"}}>
                {item}<span style={{width:4,height:4,borderRadius:"50%",background:"var(--accent)",display:"inline-block",opacity:0.5}}/>
              </span>
            )))}
          </div></div>
        </div>

        {/* VALUE PROPS */}
        <section className="py-24">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {num:"01",icon:"⚡",title:"Expertise technique",desc:"Performance, SEO, accessibilité et architecture robuste dès la conception.",color:"rgba(79,70,229,0.08)"},
              {num:"02",icon:"📈",title:"Résultats mesurables",desc:"ROI tangible et conversion mesurable — +100% ciblé en 90 jours.",color:"rgba(245,158,11,0.08)"},
              {num:"03",icon:"🚀",title:"Innovation continue",desc:"Veille technologique et solutions avant-gardistes pour rester en tête.",color:"rgba(5,150,105,0.08)"},
              {num:"04",icon:"🛡️",title:"Support dédié",desc:"Accompagnement personnalisé de A à Z, avant et après la mise en ligne.",color:"rgba(239,68,68,0.08)"},
            ].map((item,idx)=>(
              <div key={idx} className="card grad-border anim-once anim-scale" style={{padding:"2rem",animationDelay:`${idx*80}ms`}}>
                <div className="flex items-center justify-between mb-6">
                  <div className="icon-blob" style={{background:item.color,fontSize:"1.3rem"}}>{item.icon}</div>
                  <span className="section-num">{item.num}</span>
                </div>
                <h3 className="text-lg font-bold display-text mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{color:"var(--text-2)"}}>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TECH STACK */}
        <section className="pb-16 text-center">
          <div className="section-label justify-center mb-6">Notre stack technologique</div>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map(t=><span key={t} className="pill pill-dark" style={{fontSize:"0.8rem",padding:"0.45rem 1rem"}}>{t}</span>)}
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="scroll-mt-24 py-24">
          <div className="flex items-end justify-between gap-8 mb-16">
            <div><div className="section-label mb-4">Notre savoir-faire</div><h2 className="display-text text-4xl lg:text-5xl anim-once anim-slide-l">Des solutions<br/><span className="gradient-text">sur mesure</span></h2></div>
            <p className="hidden lg:block max-w-xs text-base" style={{color:"var(--text-2)"}}>Nous créons des expériences digitales qui marquent les esprits et génèrent des résultats durables.</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((svc,idx)=>(
              <div key={idx} className="card overflow-hidden lift anim-once anim-scale" style={{animationDelay:`${idx*100}ms`}}>
                <div className="relative overflow-hidden" style={{aspectRatio:"16/10"}}>
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover" style={{transition:"transform 0.7s var(--ease-spring)"}} onMouseEnter={e=>(e.currentTarget.style.transform="scale(1.08)")} onMouseLeave={e=>(e.currentTarget.style.transform="scale(1)")}/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(to bottom, transparent 40%, rgba(15,15,35,0.6))"}}/>
                  <span className="absolute top-4 left-4"><span className={`pill ${svc.badgeType}`}>{svc.badge}</span></span>
                  <span className="absolute bottom-4 right-4 display-text text-white font-black opacity-20 text-6xl" style={{lineHeight:1}}>{svc.num}</span>
                </div>
                <div style={{padding:"1.75rem"}}>
                  <h3 className="display-text text-xl mb-2">{svc.title}</h3>
                  <p className="text-sm leading-relaxed mb-5" style={{color:"var(--text-2)"}}>{svc.desc}</p>
                  <ul className="space-y-2">
                    {svc.features.map((f,i)=>(
                      <li key={i} className="flex items-center gap-2.5 text-sm" style={{color:"var(--text-muted)"}}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={svc.iconColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STATS BAND */}
        <section className="rounded-2xl my-4" style={{background:"var(--grad-brand)",padding:"4rem 3rem"}}>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-white text-center">
            {[["50+","Clients satisfaits"],["98%","Satisfaction"],["156+","Projets livrés"],["24/7","Support dédié"]].map(([n,l],i)=>(
              <div key={i} className="anim-once anim-fade" style={{animationDelay:`${i*100}ms`}}>
                <div className="font-bold display-text text-white" style={{fontSize:"clamp(2.5rem,5vw,3.5rem)",letterSpacing:"-0.04em"}}>{n}</div>
                <div style={{marginTop:"0.4rem",fontSize:"0.85rem",opacity:0.75}}>{l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* PRICING */}
        <section id="tarifs" className="scroll-mt-24 py-24">
          <div className="text-center mb-16">
            <div className="section-label justify-center mb-4">Transparence tarifaire</div>
            <h2 className="display-text text-4xl lg:text-5xl anim-once anim-fade">Des tarifs <span className="gradient-text">clairs et accessibles</span></h2>
            <p className="mt-4 text-base max-w-xl mx-auto" style={{color:"var(--text-2)"}}>Pas de surprise en cours de projet. Tout est défini dès le départ. Paiement possible en Mobile Money.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3 items-start">
            {pricing.map((plan,idx)=>(
              <div key={idx} className="relative card anim-once anim-scale" style={{padding:"2rem",animationDelay:`${idx*100}ms`,border:plan.highlighted?"2px solid var(--accent)":"1px solid var(--border)",boxShadow:plan.highlighted?"0 0 0 6px rgba(79,70,229,0.08), var(--shadow-lg)":undefined}}>
                {plan.badge&&<div className="absolute -top-3 left-1/2" style={{transform:"translateX(-50%)"}}>
                  <span style={{background:"var(--grad-brand)",color:"#fff",fontSize:"0.72rem",fontWeight:700,padding:"0.3rem 1rem",borderRadius:"99px",whiteSpace:"nowrap",display:"inline-block"}}>{plan.badge}</span>
                </div>}
                <div className="mb-6">
                  <h3 className="display-text text-xl mb-1">{plan.name}</h3>
                  <div className="text-xs mb-3" style={{color:"var(--text-muted)"}}>{plan.label}</div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="display-text" style={{fontSize:"2rem",letterSpacing:"-0.04em",color:plan.highlighted?"var(--accent)":"var(--text)"}}>{plan.price}</span>
                    {plan.unit&&<span className="text-sm" style={{color:"var(--text-muted)"}}>{plan.unit}</span>}
                  </div>
                  <p className="text-sm" style={{color:"var(--text-2)"}}>{plan.desc}</p>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f,i)=>(
                    <li key={i} className="flex items-center gap-2.5 text-sm" style={{color:"var(--text-muted)"}}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={plan.highlighted?"var(--accent)":"var(--accent-jade)"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`btn ${plan.highlighted?"btn-accent":"btn-ghost"}`} style={{padding:"0.8rem",width:"100%",justifyContent:"center",display:"flex"}}>{plan.cta}</a>
              </div>
            ))}
          </div>
          <p className="text-center text-sm mt-8" style={{color:"var(--text-muted)"}}>Tous les prix sont HT · Acompte 50% au démarrage · Orange Money, MTN MoMo, Wave, virement</p>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="scroll-mt-24 py-24">
          <div className="flex items-end justify-between gap-6 mb-16">
            <div><div className="section-label mb-4">Nos réalisations</div><h2 className="display-text text-4xl lg:text-5xl anim-once anim-slide-l">Portfolio sélectif</h2></div>
            <a href="#contact" className="hidden md:inline-flex btn btn-primary" style={{whiteSpace:"nowrap"}}>Lancer un projet →</a>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {portfolio.map((p,idx)=>(
              <div key={idx} className="card grad-border anim-once anim-scale" style={{padding:"2rem",animationDelay:`${idx*80}ms`}}>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div><div className="font-bold text-lg display-text" style={{letterSpacing:"-0.02em"}}>{p.name}</div><div className="text-xs mt-1" style={{color:"var(--text-muted)"}}>{p.type}</div></div>
                  <span className="pill pill-indigo" style={{whiteSpace:"nowrap",flexShrink:0}}>{p.tag}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{color:"var(--text-2)"}}>{p.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold" style={{color:"var(--accent)"}}>
                  Voir le détail<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INNOVATION */}
        <section id="innovation" className="scroll-mt-24 py-24 rounded-3xl -mx-6 px-6 lg:-mx-8 lg:px-8" style={{background:"var(--surface-2)"}}>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="section-label mb-4">Notre vision</div>
              <h2 className="display-text text-4xl lg:text-5xl anim-once anim-slide-l">Roadmap &<br/><span className="gradient-text">innovation</span></h2>
              <p className="mt-4 text-base leading-relaxed" style={{color:"var(--text-2)"}}>Une feuille de route ambitieuse pour transformer durablement le paysage digital de nos clients.</p>
              <div className="mt-8 card" style={{padding:"1.25rem 1.5rem",display:"flex",alignItems:"center",gap:"1rem"}}>
                <div className="icon-blob" style={{background:"var(--grad-brand)",flexShrink:0}}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                </div>
                <div><div className="text-sm font-bold">Déjà disponible</div><div className="text-xs" style={{color:"var(--text-muted)"}}>MVP du générateur de devis intelligent</div></div>
                <span className="pill pill-jade" style={{marginLeft:"auto",flexShrink:0,fontSize:"0.7rem"}}>Live</span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {roadmapItems.map((item,idx)=>(
                  <div key={idx} className="card lift anim-once anim-scale" style={{padding:"1.5rem",animationDelay:`${idx*80}ms`}}>
                    <span className="section-num">{item.status}</span>
                    <h3 className="font-bold text-base display-text mb-1.5 mt-3">{item.title}</h3>
                    <p className="text-sm leading-relaxed" style={{color:"var(--text-muted)"}}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TEAM */}
        <section id="equipe" className="scroll-mt-24 py-24">
          <div className="text-center mb-16">
            <div className="section-label justify-center mb-4">L'équipe</div>
            <h2 className="display-text text-4xl lg:text-5xl anim-once anim-fade">Des <span className="gradient-text">experts passionnés</span></h2>
            <p className="mt-4 text-base max-w-lg mx-auto" style={{color:"var(--text-2)"}}>Une équipe jeune, multidisciplinaire et ancrée dans les réalités du marché africain.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member,idx)=>(
              <div key={idx} className="card lift text-center anim-once anim-scale" style={{padding:"2rem",animationDelay:`${idx*80}ms`}}>
                <div style={{width:72,height:72,borderRadius:"50%",background:member.color,border:`2px solid ${member.textColor}33`,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1.25rem",fontSize:"1.75rem",fontFamily:"var(--font-display)",fontWeight:800,color:member.textColor}}>
                  {member.avatar}
                </div>
                <h3 className="font-bold display-text mb-1" style={{fontSize:"1rem"}}>{member.name}</h3>
                <p className="text-sm" style={{color:"var(--text-muted)"}}>{member.role}</p>
                <div style={{height:2,width:32,borderRadius:99,background:"var(--grad-brand)",margin:"1rem auto 0"}}/>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-2xl text-center anim-once anim-fade" style={{background:"var(--grad-subtle)",border:"1px solid var(--border)",padding:"1.5rem"}}>
            <p className="text-sm" style={{color:"var(--text-2)"}}>🌍 Équipe 100% africaine · Basée à Garoua, Cameroun · Opérant dans toute l'Afrique francophone</p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24">
          <div className="text-center mb-16">
            <div className="section-label justify-center mb-4">Témoignages</div>
            <h2 className="display-text text-4xl lg:text-5xl anim-once anim-fade">Ils nous font confiance</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((t,idx)=>(
              <div key={idx} className="card lift anim-once anim-scale" style={{padding:"2.25rem",animationDelay:`${idx*100}ms`}}>
                <div className="quote-mark">"</div>
                <p className="mt-2 text-sm leading-relaxed" style={{color:"var(--text-2)"}}>{t.text}</p>
                <div className="mt-6 flex items-center gap-3 pt-5" style={{borderTop:"1px solid var(--border-2)"}}>
                  <div className="icon-blob" style={{width:38,height:38,background:"var(--grad-subtle)",fontSize:"1rem"}}>{t.name[0]}</div>
                  <div><div className="text-sm font-bold">{t.name}</div><div className="text-xs" style={{color:"var(--text-muted)"}}>{t.role}</div></div>
                  <div className="ml-auto flex gap-0.5">
                    {[...Array(5)].map((_,i)=><svg key={i} width="12" height="12" viewBox="0 0 20 20" fill="var(--accent-gold)"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 py-24 rounded-3xl -mx-6 px-6 lg:-mx-8 lg:px-8" style={{background:"var(--surface-2)"}}>
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="section-label mb-4">FAQ</div>
              <h2 className="display-text text-4xl lg:text-5xl anim-once anim-slide-l">Vos questions,<br/><span className="gradient-text">nos réponses</span></h2>
              <p className="mt-4 text-base leading-relaxed" style={{color:"var(--text-2)"}}>Une question non listée ? Contactez-nous sur WhatsApp — réponse en moins de 2h.</p>
              <a href="https://wa.me/237690161168" target="_blank" className="btn btn-accent mt-6 inline-flex" style={{padding:"0.75rem 1.5rem"}}>📲 WhatsApp</a>
            </div>
            <div className="lg:col-span-8 flex flex-col gap-3">
              {faqs.map((faq,idx)=><FaqItem key={idx} q={faq.q} a={faq.a}/>)}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 py-24">
          <div className="rounded-3xl overflow-hidden" style={{background:"var(--surface)",border:"1px solid var(--border)",boxShadow:"var(--shadow-xl)"}}>
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between" style={{background:"var(--grad-brand)"}}>
                <div>
                  <span className="pill" style={{background:"rgba(255,255,255,0.15)",color:"white",border:"1px solid rgba(255,255,255,0.2)",fontSize:"0.72rem"}}>Lancez votre projet</span>
                  <h2 className="display-text text-3xl lg:text-4xl text-white mt-6 mb-4">Prêt à transformer votre présence digitale ?</h2>
                  <p className="text-base" style={{color:"rgba(255,255,255,0.75)"}}>Discutons de vos objectifs et créons ensemble une solution sur mesure qui génère de vrais résultats.</p>
                </div>
                <div className="mt-10 space-y-3">
                  {[["📞","WhatsApp","+237 690 161 168"],["✉️","Email","contact@aertheris.com"]].map(([icon,label,val])=>(
                    <div key={String(label)} className="flex items-center gap-4 rounded-xl" style={{background:"rgba(255,255,255,0.1)",padding:"0.85rem 1.1rem",border:"1px solid rgba(255,255,255,0.12)"}}>
                      <span style={{fontSize:"1.1rem"}}>{icon}</span>
                      <div><div className="text-xs font-semibold text-white opacity-60">{label}</div><div className="text-sm font-semibold text-white">{val}</div></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-7 p-8 lg:p-12">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-12" style={{borderTop:"1px solid var(--border-2)"}}>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img src="/ae.jpeg" alt="Aertheris" className="h-9 w-9 rounded-xl object-contain" style={{border:"1px solid var(--border)",padding:"2px"}} width={36} height={36}/>
              <div>
                <div style={{fontFamily:"var(--font-display)",fontWeight:800,fontSize:"0.9rem",letterSpacing:"-0.03em"}}>Aertheris</div>
                <div className="text-xs" style={{color:"var(--text-muted)"}}>Tech & Infrastructure Studio · Garoua, Cameroun</div>
              </div>
            </div>
            <nav className="flex flex-wrap gap-6">
              {[["Services","#services"],["Tarifs","#tarifs"],["Innovation","#innovation"],["Équipe","#equipe"],["FAQ","#faq"],["Contact","#contact"]].map(([l,h])=>(
                <a key={l} href={h} className="footer-link">{l}</a>
              ))}
            </nav>
            <div className="flex items-center gap-4">
              <a
                className="footer-link"
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                className="footer-link"
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                className="footer-link"
                href="https://www.tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                title="TikTok"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 3v10.5a3.5 3.5 0 1 1-3-3.45" />
                  <path d="M14 6.5c1.2 1.8 3.3 3 6 3" />
                </svg>
              </a>
              <a
                className="footer-link"
                href="https://www.facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                title="Facebook"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                className="footer-link"
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                title="X"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l7.5 8.5L4 20h4l5.3-5.9L18 20h2l-7.9-9L20 4h-4l-4.6 5.2L8 4H4z" />
                </svg>
              </a>
            </div>
            <div className="text-xs" style={{color:"var(--text-light)"}}>© 2026 Aertheris · Tous droits réservés.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}