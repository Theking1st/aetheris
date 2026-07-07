'use client';

import { useState } from 'react';

type City = 'douala' | 'garoua' | 'autre';
type Bedrooms = '2-3' | '4+' | 'immeuble';
type Domotique = 'essentielle' | 'complete';

const cities = [
  { id: 'garoua' as City, label: 'Garoua', multiplier: 1.0 },
  { id: 'douala' as City, label: 'Douala (bientôt)', multiplier: 1.2 },
  { id: 'autre' as City, label: 'Autre ville', multiplier: 1.1 },
];

const bedroomOptions = [
  { id: '2-3' as Bedrooms, label: '2-3 Chambres', basePrice: 15 },
  { id: '4+' as Bedrooms, label: '4+ Chambres', basePrice: 25 },
  { id: 'immeuble' as Bedrooms, label: 'Immeuble de rapport', basePrice: 50 },
];

const domotiqueOptions = [
  { id: 'essentielle' as Domotique, label: 'Sécurité Essentielle', multiplier: 1.0, desc: 'Contrôle d\'accès, caméras, alarme' },
  { id: 'complete' as Domotique, label: 'Maison 100% Connectée', multiplier: 1.3, desc: 'Tout inclus + éclairage, volets, énergie' },
];

export default function BudgetSimulator() {
  const [city, setCity] = useState<City>('garoua');
  const [bedrooms, setBedrooms] = useState<Bedrooms>('2-3');
  const [domotique, setDomotique] = useState<Domotique>('essentielle');

  const calculateBudget = () => {
    const cityData = cities.find(c => c.id === city);
    const bedroomData = bedroomOptions.find(b => b.id === bedrooms);
    const domotiqueData = domotiqueOptions.find(d => d.id === domotique);

    if (!cityData || !bedroomData || !domotiqueData) return { min: 0, max: 0 };

    const base = bedroomData.basePrice * cityData.multiplier * domotiqueData.multiplier;
    const min = Math.round(base * 0.85);
    const max = Math.round(base * 1.15);

    return { min, max };
  };

  const budget = calculateBudget();

  const generateWhatsAppMessage = () => {
    const cityLabel = cities.find(c => c.id === city)?.label;
    const bedroomLabel = bedroomOptions.find(b => b.id === bedrooms)?.label;
    const domotiqueLabel = domotiqueOptions.find(d => d.id === domotique)?.label;

    return encodeURIComponent(
      `Bonjour, j'ai simulé mon projet de villa intelligente sur votre site.\n\n📍 Ville : ${cityLabel}\n🏠 Type : ${bedroomLabel}\n🔌 Niveau domotique : ${domotiqueLabel}\n💰 Budget estimé : ${budget.min}M - ${budget.max}M FCFA\n\nJe souhaite obtenir un devis officiel et discuter de mon projet.`
    );
  };

  return (
    <section className="py-20 rounded-2xl -mx-2 px-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8" style={{ background: "var(--surface-2)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4" style={{ background: "var(--accent)", color: "#fff" }}>
            Simulateur de Budget
          </div>
          <h2 className="display-text text-3xl sm:text-4xl lg:text-5xl mb-4">
            Estimez votre projet en <span style={{ color: "var(--accent)" }}>3 clics</span>
          </h2>
          <p className="max-w-2xl mx-auto" style={{ fontSize: "1rem", color: "var(--text-2)", lineHeight: 1.7 }}>
            Obtenez une estimation indicative gratuite pour votre villa intelligente.
          </p>
        </div>

        {/* Step A: City */}
        <div className="mb-8">
          <label className="block text-sm font-bold mb-4" style={{ color: "var(--text)" }}>
            Étape 1 : Choisissez votre ville
          </label>
          <div className="grid grid-cols-3 gap-4">
            {cities.map((c) => (
              <button
                key={c.id}
                onClick={() => setCity(c.id)}
                className={`p-4 rounded-xl font-bold text-sm transition-all duration-300 border-2 ${
                  city === c.id
                    ? 'border-2'
                    : 'border border-opacity-30'
                }`}
                style={{
                  background: city === c.id ? "var(--accent)" : "var(--surface)",
                  borderColor: city === c.id ? "var(--accent)" : "var(--border)",
                  color: city === c.id ? "#fff" : "var(--text)",
                }}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step B: Bedrooms */}
        <div className="mb-8">
          <label className="block text-sm font-bold mb-4" style={{ color: "var(--text)" }}>
            Étape 2 : Type de projet
          </label>
          <div className="grid grid-cols-3 gap-4">
            {bedroomOptions.map((b) => (
              <button
                key={b.id}
                onClick={() => setBedrooms(b.id)}
                className={`p-4 rounded-xl font-bold text-sm transition-all duration-300 border-2 ${
                  bedrooms === b.id
                    ? 'border-2'
                    : 'border border-opacity-30'
                }`}
                style={{
                  background: bedrooms === b.id ? "var(--accent)" : "var(--surface)",
                  borderColor: bedrooms === b.id ? "var(--accent)" : "var(--border)",
                  color: bedrooms === b.id ? "#fff" : "var(--text)",
                }}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step C: Domotique */}
        <div className="mb-8">
          <label className="block text-sm font-bold mb-4" style={{ color: "var(--text)" }}>
            Étape 3 : Niveau de domotique
          </label>
          <div className="grid grid-cols-2 gap-4">
            {domotiqueOptions.map((d) => (
              <button
                key={d.id}
                onClick={() => setDomotique(d.id)}
                className={`p-5 rounded-xl text-left transition-all duration-300 border-2 ${
                  domotique === d.id
                    ? 'border-2'
                    : 'border border-opacity-30'
                }`}
                style={{
                  background: domotique === d.id ? "var(--accent-jade)" : "var(--surface)",
                  borderColor: domotique === d.id ? "var(--accent-jade)" : "var(--border)",
                  color: domotique === d.id ? "#fff" : "var(--text)",
                }}
              >
                <div className="font-bold text-sm mb-1">{d.label}</div>
                <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>{d.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Result */}
        <div className="p-8 rounded-2xl text-center" style={{ background: "var(--grad-brand)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.8)", marginBottom: 8 }}>
            Estimation budgétaire indicative
          </div>
          <div className="display-text mb-4" style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 800, color: "#fff" }}>
            {budget.min}M - {budget.max}M FCFA
          </div>
          <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", marginBottom: 24 }}>
            *Cette estimation est indicative et sujette à modification après visite technique.
          </p>
          <a
            href={`https://wa.me/237690161168?text=${generateWhatsAppMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300"
            style={{ background: "#25D366", color: "#fff", boxShadow: "0 4px 20px -5px rgba(37,211,102,0.4)" }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 25px -5px rgba(37,211,102,0.5)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px -5px rgba(37,211,102,0.4)"; }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Obtenir mon devis officiel
          </a>
        </div>
      </div>
    </section>
  );
}
