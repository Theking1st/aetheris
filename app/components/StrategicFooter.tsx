'use client';

export default function StrategicFooter() {
  return (
    <footer className="py-16" style={{ borderTop: "1px solid var(--border-2)", background: "var(--surface-2)" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Top Section - Locations & Guarantees */}
        <div className="grid gap-12 lg:grid-cols-2 mb-16">
          
          {/* Locations */}
          <div>
            <h3 className="display-text text-xl font-bold mb-6" style={{ color: "var(--text)" }}>
              Notre Zone d'Intervention
            </h3>
            <div className="space-y-6">
              <div className="p-5 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(5,150,105,0.15)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1" style={{ color: "var(--text)" }}>Siège Social - Garoua</div>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                      Quartier plateau, Avenue des banques<br />
                      Garoua, Cameroun<br />
                      <span style={{ color: "var(--accent-jade)", fontSize: "0.8rem" }}>Bureau d'Études & Chantiers</span>
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-5 rounded-xl" style={{ background: "var(--surface-2)", border: "1px dashed var(--border)" }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(6,182,212,0.1)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                      <circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-lg mb-1" style={{ color: "var(--text-muted)" }}>Expansion Future</div>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                      Prochainement : Douala et autres villes du Cameroun<br />
                      <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>Suivez notre croissance</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Guarantees */}
          <div>
            <h3 className="display-text text-xl font-bold mb-6" style={{ color: "var(--text)" }}>
              Nos Garanties
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(5,150,105,0.15)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold mb-1" style={{ color: "var(--text)" }}>Garantie Décennale BTP</div>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                    10 ans de garantie sur tous les ouvrages de structure (fondations, murs, toiture).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(6,182,212,0.15)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                    <path d="M2 17l10 5 10-5"/>
                    <path d="M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold mb-1" style={{ color: "var(--text)" }}>Normes Domotiques Sécurisées</div>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                    Protocoles certifiés, cryptage des données et conformité aux standards internationaux.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(251,146,60,0.15)" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <div className="font-bold mb-1" style={{ color: "var(--text)" }}>Support 24/7</div>
                  <p style={{ fontSize: "0.875rem", color: "var(--text-2)", lineHeight: 1.6 }}>
                    Assistance technique permanente pour tous nos systèmes domotiques installés.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px mb-12" style={{ background: "var(--border)" }} />

        {/* Bottom Section - Links & Social */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          
          {/* Brand */}
          <div className="flex items-center gap-4">
            <img src="/ae.jpeg" alt="Aertheris" style={{ width: 48, height: 48, borderRadius: 12, objectFit: "contain", border: "1px solid var(--border)", padding: 4 }} width={48} height={48} />
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.03em", color: "var(--text)" }}>Aertheris</div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Tech & Infrastructure Studio · Cameroun</div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center gap-6">
            {[
              { label: 'Services', href: '#services' },
              { label: 'Tarifs', href: '#tarifs' },
              { label: 'Portfolio', href: '#portfolio' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors"
                style={{ color: "var(--text-muted)" }}
                onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text-muted)"; }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {[
              { 
                name: 'LinkedIn', 
                href: 'https://www.linkedin.com', 
                icon: <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /> 
              },
              { 
                name: 'Instagram', 
                href: 'https://www.instagram.com', 
                icon: (
                  <>
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </>
                )
              },
              { 
                name: 'TikTok', 
                href: 'https://www.tiktok.com', 
                icon: <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /> 
              },
              { 
                name: 'Facebook', 
                href: 'https://www.facebook.com', 
                icon: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> 
              },
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text-muted)" }}
                onMouseEnter={(e) => { 
                  e.currentTarget.style.borderColor = "var(--accent)"; 
                  e.currentTarget.style.background = "rgba(6,182,212,0.1)"; 
                  e.currentTarget.style.color = "var(--accent)"; 
                }}
                onMouseLeave={(e) => { 
                  e.currentTarget.style.borderColor = "var(--border)"; 
                  e.currentTarget.style.background = "var(--surface)"; 
                  e.currentTarget.style.color = "var(--text-muted)"; 
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 text-center" style={{ borderTop: "1px solid var(--border-2)" }}>
          <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            © 2026 Aertheris · Tous droits réservés · Construisons ensemble l'avenir de l'immobilier intelligent au Cameroun
          </p>
        </div>
      </div>
    </footer>
  );
}