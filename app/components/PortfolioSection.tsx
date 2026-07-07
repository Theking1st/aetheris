"use client";
import { useState, useEffect, useRef } from "react";

/* ─── Types ─────────────────────────────────────────── */
type Sector = "Tous" | "BTP" | "Immobilier" | "Services" | "Smart House";

interface ProjectResult { label: string; value: number; suffix: string; }
interface Project {
  id: number;
  name: string;
  type: string;
  sector: Exclude<Sector, "Tous">;
  tag: string;
  pillClass: string;
  desc: string;
  longDesc: string;
  tech: string[];
  results: ProjectResult[];
  img: string;
  featured: boolean;
}

/* ─── Data ──────────────────────────────────────────── */
const SECTORS: Sector[] = ["Tous", "BTP", "Immobilier", "Services", "Smart House"];

const projects: Project[] = [
  {
    id: 1,
    name: "Atlas Rénovation",
    type: "BTP · Site vitrine",
    sector: "BTP",
    tag: "+80% conversions",
    pillClass: "pill-jade",
    desc: "Mise en avant des chantiers, avant/après, zones d'intervention et parcours devis optimisé.",
    longDesc: "Refonte complète du site d'une entreprise de rénovation : galerie de chantiers filtrée par type de travaux, comparatifs avant/après interactifs, carte des zones d'intervention et un tunnel de prise de contact repensé pour qualifier les demandes dès la première interaction.",
    tech: ["Next.js", "Tailwind CSS", "Prisma", "MySQL"],
    results: [
      { label: "Conversions", value: 80, suffix: "%" },
      { label: "Temps / page", value: 3,  suffix: "min" },
      { label: "Score SEO",   value: 96, suffix: "/100" },
    ],
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1100&h=650&fit=crop",
    featured: true,
  },
  {
    id: 2,
    name: "ImmoClair Pro",
    type: "Immobilier · Plateforme",
    sector: "Immobilier",
    tag: "Acheteurs & vendeurs",
    pillClass: "pill-gold",
    desc: "Plateforme de mise en relation acheteurs/vendeurs : annonces, recherche multi-critères, fiches biens et messagerie intégrée.",
    longDesc: "Plateforme complète de mise en relation avec système de recherche multi-critères, fiches biens détaillées avec galerie photo, calculateur de financement et messagerie directe entre propriétaires et acquéreurs.",
    tech: ["React", "TypeScript", "Supabase", "Vercel"],
    results: [
      { label: "Annonces actives", value: 120, suffix: "+" },
      { label: "Taux de contact",  value: 42,  suffix: "%" },
      { label: "Délai réponse",    value: 2,   suffix: "h" },
    ],
    img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=700&h=520&fit=crop",
    featured: false,
  },
  {
    id: 3,
    name: "Nova Services Pro",
    type: "Services · Corporate",
    sector: "Services",
    tag: "+120% trafic",
    pillClass: "pill-indigo",
    desc: "Discours clarifié, preuves sociales, FAQ SEO-optimisée et formulaire multi-étapes orienté conversion.",
    longDesc: "Repositionnement digital complet d'une société B2B : refonte du messaging, restructuration des pages service, intégration de preuves sociales, FAQ SEO et formulaire multi-étapes pour réduire les frictions à la conversion.",
    tech: ["Next.js", "Tailwind", "Resend", "Vercel"],
    results: [
      { label: "Trafic organique", value: 120, suffix: "%" },
      { label: "Leads / mois",     value: 35,  suffix: "+" },
      { label: "Taux rebond",      value: -28, suffix: "%" },
    ],
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=520&fit=crop",
    featured: false,
  },
  {
    id: 4,
    name: "BâtiDevis",
    type: "BTP · Outil IA",
    sector: "BTP",
    tag: "Qualification leads",
    pillClass: "pill-jade",
    desc: "Simulateur IA de devis, collecte progressive, export PDF personnalisé et transmission directe au commercial.",
    longDesc: "Application web de génération de devis automatique : simulateur de coût par type de travaux, collecte progressive des besoins, génération PDF personnalisée et envoi direct au commercial — en moins de 3 minutes.",
    tech: ["React", "OpenAI", "Prisma", "MongoDB"],
    results: [
      { label: "Devis générés",  value: 200, suffix: "+" },
      { label: "Qualification",  value: 78,  suffix: "%" },
      { label: "Temps saisie",   value: 3,   suffix: "min" },
    ],
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&h=520&fit=crop",
    featured: false,
  },
];

/* ─── Animated Counter ──────────────────────────────── */
function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started.current) return;
      started.current = true;
      const abs = Math.abs(value);
      const steps = 40;
      let count = 0;
      const timer = setInterval(() => {
        count = Math.min(count + abs / steps, abs);
        setCurrent(Math.round(count));
        if (count >= abs) clearInterval(timer);
      }, 800 / steps);
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return <span ref={ref}>{value < 0 ? "-" : ""}{current}{suffix}</span>;
}

/* ─── Project Card ──────────────────────────────────── */
function ProjectCard({ project, featured = false, onClick }: {
  project: Project;
  featured?: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="anim-once anim-scale"
      style={{
        position: "relative",
        borderRadius: "var(--r-xl)",
        overflow: "hidden",
        cursor: "pointer",
        aspectRatio: featured ? "21/8" : "4/3",
        boxShadow: hovered ? "var(--shadow-xl)" : "var(--shadow-md)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        transition: "transform 0.35s var(--ease-spring), box-shadow 0.3s var(--ease-smooth)",
        border: "1px solid var(--border)",
        outline: "none",
      }}
    >
      {/* Background image */}
      <img
        src={project.img}
        alt={project.name}
        style={{
          width: "100%", height: "100%", objectFit: "cover", display: "block",
          transform: hovered ? "scale(1.07)" : "scale(1)",
          transition: "transform 0.65s var(--ease-spring)",
        }}
      />

      {/* Base gradient overlay */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,42,111,0.88) 0%, rgba(11,42,111,0.35) 55%, transparent 100%)" }} />

      {/* Hover color tint */}
      <div style={{ position: "absolute", inset: 0, background: "rgba(6,182,212,0.10)", opacity: hovered ? 1 : 0, transition: "opacity 0.3s" }} />

      {/* Top-left: sector badge */}
      <div style={{ position: "absolute", top: featured ? "1.25rem" : "0.875rem", left: featured ? "1.5rem" : "1rem" }}>
        <span className={`pill ${project.pillClass}`} style={{ fontSize: "0.7rem" }}>{project.sector}</span>
      </div>

      {/* Bottom content */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        padding: featured ? "1.75rem 2rem" : "1rem 1.25rem",
      }}>
        <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.6)", fontWeight: 500, marginBottom: 4 }}>{project.type}</div>

        <h3
          style={{
            fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "-0.025em",
            fontSize: featured ? "clamp(1.25rem,2.5vw,1.75rem)" : "1.1rem",
            color: "#fff", lineHeight: 1.15, marginBottom: "0.5rem",
          }}
        >
          {project.name}
        </h3>

        {/* Description — always on featured, on hover for others */}
        <p style={{
          fontSize: featured ? "0.875rem" : "0.8rem",
          color: "rgba(255,255,255,0.75)", lineHeight: 1.6,
          maxWidth: featured ? 520 : "none",
          maxHeight: (featured || hovered) ? 80 : 0,
          overflow: "hidden",
          opacity: (featured || hovered) ? 1 : 0,
          transition: "max-height 0.35s var(--ease-spring), opacity 0.3s",
          marginBottom: featured ? "1rem" : 0,
        }}>
          {project.desc}
        </p>

        {/* Results metrics — featured card only */}
        {featured && (
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.875rem" }}>
            {project.results.map((r, i) => (
              <div key={i} style={{
                background: "rgba(255,255,255,0.12)",
                backdropFilter: "blur(8px)",
                borderRadius: 10, padding: "0.4rem 0.875rem",
                border: "1px solid rgba(255,255,255,0.18)",
              }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.05rem", color: "#fff" }}>
                  <AnimatedCounter value={r.value} suffix={r.suffix} />
                </div>
                <div style={{ fontSize: "0.62rem", color: "rgba(255,255,255,0.65)", marginTop: 1 }}>{r.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* CTA arrow */}
        <div style={{
          display: "flex", alignItems: "center", gap: 5,
          fontSize: "0.78rem", fontWeight: 700,
          color: hovered ? "var(--accent-gold)" : "rgba(255,255,255,0.75)",
          transition: "color 0.25s",
          marginTop: featured ? 0 : (hovered ? "0.5rem" : "0.25rem"),
        }}>
          Voir le détail
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ transform: hovered ? "translateX(4px)" : "translateX(0)", transition: "transform 0.25s var(--ease-spring)" }}>
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ─── Project Modal ─────────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
        background: "rgba(11,42,111,0.5)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div style={{
        background: "var(--surface)",
        borderRadius: "var(--r-xl)",
        width: "100%", maxWidth: 680, maxHeight: "92vh",
        overflowY: "auto",
        boxShadow: "0 40px 80px rgba(11,42,111,0.30)",
        animation: "scaleUp 0.3s var(--ease-spring)",
        border: "1px solid var(--border)",
      }}>

        {/* ── Image header ── */}
        <div style={{ position: "relative", aspectRatio: "16/7", overflow: "hidden", borderRadius: "var(--r-xl) var(--r-xl) 0 0" }}>
          <img src={project.img} alt={project.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,42,111,0.75) 0%, transparent 55%)" }} />

          {/* Close */}
          <button
            onClick={onClose}
            style={{
              position: "absolute", top: 12, right: 12,
              width: 36, height: 36, borderRadius: "50%",
              background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
              border: "1px solid rgba(255,255,255,0.25)", color: "#fff",
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.28)")}
            onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
            aria-label="Fermer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>

          {/* Overlay text */}
          <div style={{ position: "absolute", bottom: "1.25rem", left: "1.5rem" }}>
            <span className={`pill ${project.pillClass}`} style={{ fontSize: "0.7rem" }}>{project.tag}</span>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.25rem,3vw,1.6rem)", color: "#fff", letterSpacing: "-0.025em", marginTop: 6, lineHeight: 1.1 }}>
              {project.name}
            </h3>
            <div style={{ fontSize: "0.73rem", color: "rgba(255,255,255,0.72)", marginTop: 3 }}>{project.type}</div>
          </div>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: "clamp(1.25rem,4vw,1.75rem)" }}>

          {/* Results */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.625rem", marginBottom: "1.5rem" }}>
            {project.results.map((r, i) => (
              <div key={i} style={{ background: "var(--surface-2)", borderRadius: "var(--r-md)", padding: "0.875rem", textAlign: "center" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.4rem", letterSpacing: "-0.04em", background: "var(--grad-brand)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", color: "var(--primary)" }}>
                  <AnimatedCounter value={r.value} suffix={r.suffix} />
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 3 }}>{r.label}</div>
              </div>
            ))}
          </div>

          {/* Long description */}
          <p style={{ fontSize: "0.9rem", lineHeight: 1.75, color: "var(--text-2)", marginBottom: "1.25rem" }}>
            {project.longDesc}
          </p>

          {/* Tech stack */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "0.6rem" }}>
              Stack utilisée
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {project.tech.map(t => (
                <span key={t} className="pill pill-dark" style={{ fontSize: "0.75rem" }}>{t}</span>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href="#contact"
              onClick={onClose}
              className="btn btn-accent"
              style={{ padding: "0.75rem 1.5rem", fontSize: "0.875rem" }}
            >
              Projet similaire →
            </a>
            <button
              onClick={onClose}
              className="btn btn-ghost"
              style={{ padding: "0.75rem 1.25rem", fontSize: "0.875rem" }}
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Main Section ──────────────────────────────────── */
export default function PortfolioSection() {
  const [activeSector, setActiveSector] = useState<Sector>("Tous");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });

  /* Sliding filter indicator */
  useEffect(() => {
    const container = filterRef.current;
    if (!container) return;
    const btn = container.querySelector('[data-active="true"]') as HTMLElement | null;
    if (btn) setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [activeSector]);

  const filtered = activeSector === "Tous" ? projects : projects.filter(p => p.sector === activeSector);
  const featured  = filtered.find(p => p.featured) ?? filtered[0];
  const rest      = filtered.filter(p => p.id !== featured?.id);

  return (
    <section id="portfolio" className="scroll-mt-24 py-20">

      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "1rem", marginBottom: "1.75rem", flexWrap: "wrap" }}>
        <div>
          <div className="section-label" style={{ marginBottom: "0.75rem" }}>Nos réalisations</div>
          <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl anim-once anim-slide-l">
            Portfolio sélectif
          </h2>
        </div>
        <a href="#contact" className="btn btn-primary" style={{ whiteSpace: "nowrap", fontSize: "0.85rem" }}>
          Lancer un projet →
        </a>
      </div>

      {/* Filter tabs */}
      <div style={{ overflowX: "auto", paddingBottom: 4, marginBottom: "1.75rem" }}>
        <div
          ref={filterRef}
          style={{ position: "relative", display: "inline-flex", background: "var(--surface-2)", borderRadius: "var(--r-full)", padding: "4px", gap: 2, minWidth: "max-content" }}
        >
          {/* Sliding pill */}
          <div
            aria-hidden
            style={{
              position: "absolute", top: 4, height: "calc(100% - 8px)",
              background: "var(--surface)", borderRadius: "var(--r-full)",
              boxShadow: "var(--shadow-sm)", border: "1px solid var(--border)",
              transition: "left 0.35s var(--ease-spring), width 0.35s var(--ease-spring)",
              left: indicator.left + 4, width: Math.max(indicator.width - 0, 0),
              pointerEvents: "none",
            }}
          />
          {SECTORS.map(sector => (
            <button
              key={sector}
              data-active={activeSector === sector ? "true" : "false"}
              onClick={() => setActiveSector(sector)}
              style={{
                position: "relative", zIndex: 1,
                padding: "0.4rem 1rem", borderRadius: "var(--r-full)",
                border: "none", background: "transparent", cursor: "pointer",
                fontSize: "0.8rem", fontWeight: 600,
                fontFamily: "var(--font-body)",
                color: activeSector === sector ? "var(--text)" : "var(--text-muted)",
                transition: "color 0.25s", whiteSpace: "nowrap",
              }}
            >
              {sector}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-muted)" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🔍</div>
          <p style={{ fontSize: "0.9rem" }}>Aucun projet dans cette catégorie pour le moment.</p>
          <a href="#contact" className="btn btn-accent" style={{ marginTop: "1rem", padding: "0.75rem 1.5rem", display: "inline-flex" }}>
            Démarrer un projet dans ce secteur →
          </a>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

          {/* Featured card — full width */}
          {featured && (
            <ProjectCard project={featured} featured onClick={() => setSelectedProject(featured)} />
          )}

          {/* Remaining cards — responsive grid */}
          {rest.length > 0 && (
            <div style={{
              display: "grid",
              gridTemplateColumns: rest.length === 1 ? "1fr" : rest.length === 2 ? "1fr 1fr" : "repeat(auto-fill, minmax(min(100%,280px),1fr))",
              gap: "1rem",
            }}>
              {rest.map((p, i) => (
                <ProjectCard key={p.id} project={p} onClick={() => setSelectedProject(p)}
                  // slight stagger via inline style trick
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile CTA */}
      <div style={{ textAlign: "center", marginTop: "2rem" }} className="md:hidden">
        <a href="#contact" className="btn btn-accent" style={{ padding: "0.875rem 2rem", fontSize: "0.9rem" }}>
          Lancer un projet →
        </a>
      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
