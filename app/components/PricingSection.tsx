'use client';

export function PricingSection() {
  const plans = [
    {
      name: "Villa Smart Essential",
      price: "Sur Devis",
      tagline: "Idéal pour les résidences privées",
      features: [
        "Plans architecturaux 2D/3D complets",
        "Suivi de chantier BTP standard",
        "Réseau domotique de base (Sécurité + Éclairage)",
        "Assistance administrative (Permis de bâtir)",
        "Garantie décennale sur le gros œuvre"
      ],
      cta: "Estimer mon projet",
      popular: false
    },
    {
      name: "Premium Smart Estate",
      price: "Sur Devis",
      tagline: "Conçu pour les villas de standing & promoteurs",
      features: [
        "Tout le pack Essential inclus",
        "Système domotique complet (Climatisation, Énergie, Voix)",
        "Intégration d'énergies renouvelables (Solaire hybride)",
        "Matériaux de finition haut de gamme importés",
        "Suivi de chantier 24/7 via application mobile client",
        "Accompagnement revente ou gestion locative"
      ],
      cta: "Lancer l'étude de projet",
      popular: true
    }
  ];

  return (
    <section className="py-20" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <h2 className="display-text text-3xl md:text-4xl">
            Des Formules Adaptées à vos <span className="gradient-text">Ambitions</span>
          </h2>
          <p className="mt-3" style={{ color: "var(--text-2)" }}>
            Une tarification transparente basée sur vos plans et le niveau technologique souhaité.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl border transition-all duration-300 flex flex-col justify-between"
              style={{
                background: plan.popular ? "var(--surface-2)" : "#FAFAF8",
                borderColor: plan.popular ? "var(--accent-jade)" : "var(--border)",
                boxShadow: plan.popular ? "0 0 30px -10px rgba(5,150,105,0.15)" : "relative",
                position: "relative"
              }}
            >
              {plan.popular && (
                <span style={{
                  position: "absolute",
                  top: -12,
                  right: 24,
                  background: "var(--accent-jade)",
                  color: "#fff",
                  fontSize: "0.65rem",
                  fontWeight: 800,
                  padding: "0.3rem 0.75rem",
                  borderRadius: 99,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em"
                }}>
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
                  {plan.features.map((feature, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: 12, fontSize: "0.875rem", color: "var(--text-2)" }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}>
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className={`w-full mt-8 font-bold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all ${
                plan.popular 
                  ? 'btn btn-accent' 
                  : 'btn btn-ghost'
              }`}>
                {plan.cta}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
