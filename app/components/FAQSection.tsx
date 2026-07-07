'use client';

import { useState } from 'react';

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Intégrez-vous la domotique sur des maisons déjà construites ?",
      a: "Oui, nous pouvons adapter nos solutions domotiques en rénovation (sans fil via protocoles sécurisés). Cependant, l'intégrer dès la phase de gros œuvre avec nos équipes BTP permet une invisibilité totale des câblages et des coûts réduits."
    },
    {
      q: "Quelles garanties offrez-vous sur vos constructions ?",
      a: "Toutes nos constructions sont couvertes par une garantie décennale (10 ans) sur la structure (gros œuvre). Les modules domotiques et équipements intelligents bénéficient quant à eux d'une garantie constructeur dédiée avec maintenance."
    },
    {
      q: "Comment fonctionne le suivi de chantier à distance ?",
      a: "Chaque semaine, notre chef de chantier met à jour votre espace client en y insérant des rapports d'avancement, des photos haute définition et les validations budgétaires. Pratique si vous résidez en dehors de Douala ou Garoua !"
    },
    {
      q: "Vos maisons intelligentes fonctionnent-elles en cas de coupure de courant ?",
      a: "Absolument. Nos architectures électriques prévoient systématiquement des bascules automatiques sur onduleurs ou installations solaires hybrides pour garantir que la sécurité et l'essentiel de la maison restent 100% opérationnels."
    }
  ];

  return (
    <section className="py-20" style={{ background: "var(--bg)", color: "var(--text)", borderTop: "1px solid var(--border-2)" }}>
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-12">
          <h2 className="display-text text-3xl font-extrabold">Questions Fréquentes</h2>
          <p className="mt-2" style={{ color: "var(--text-2)" }}>
            Tout ce que vous devez savoir sur nos projets immobiliers intelligents.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {faqs.map((faq, idx) => (
            <div key={idx} className="card rounded-2xl overflow-hidden" style={{ padding: 0 }}>
              <h3 style={{ margin: 0 }}>
                <button
                  id={`faq-header-${idx}`}
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-base transition-colors"
                  style={{ background: "transparent", border: "none", cursor: "pointer" }}
                  aria-expanded={openIdx === idx}
                  aria-controls={`faq-panel-${idx}`}
                >
                  <span>{faq.q}</span>
                  {openIdx === idx ? (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent-jade)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true">
                      <polyline points="18 15 12 9 6 15"/>
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden="true">
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  )}
                </button>
              </h3>
              {openIdx === idx && (
                <div
                  id={`faq-panel-${idx}`}
                  role="region"
                  aria-labelledby={`faq-header-${idx}`}
                  className="p-5 pt-0 text-sm leading-relaxed"
                  style={{ color: "var(--text-2)", borderTop: "1px solid var(--border-2)" }}
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
