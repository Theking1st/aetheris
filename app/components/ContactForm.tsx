'use client';

import { useMemo, useState, type FormEvent } from 'react';

type ContactFormData = {
  name: string;
  company: string;
  email: string;
  phone: string;
  sector: string;
  budget: string;
  message: string;
};

const WHATSAPP_NUMBER_INTL = '237690161168';

export default function ContactForm() {
  const [data, setData] = useState<ContactFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    sector: '',
    budget: '',
    message: '',
  });

  const [error, setError] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = useMemo(() => {
    return data.name.trim().length > 1 && /.+@.+\..+/.test(data.email.trim()) && data.message.trim().length > 5;
  }, [data.email, data.message, data.name]);

  function buildWhatsappText(d: ContactFormData) {
    const lines = [
      'Bonjour Aertheris, je souhaite obtenir une estimation gratuite.',
      '',
      `Nom: ${d.name || '-'}`,
      `Société: ${d.company || '-'}`,
      `Email: ${d.email || '-'}`,
      `Téléphone/WhatsApp: ${d.phone || '-'}`,
      `Secteur: ${d.sector || '-'}`,
      `Budget: ${d.budget || '-'}`,
      '',
      'Message:',
      d.message || '-',
    ];
    return lines.join('\n');
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (!canSubmit) {
      setError('Merci de renseigner au minimum votre nom, un email valide et un message.');
      return;
    }

    setSubmitting(true);
    try {
      const text = buildWhatsappText(data);
      const url = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Nom complet
          </label>
          <input
            className="field"
            placeholder="Jean Dupont"
            value={data.name}
            onChange={(e) => setData((p) => ({ ...p, name: e.target.value }))}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Société
          </label>
          <input
            className="field"
            placeholder="Optionnel"
            value={data.company}
            onChange={(e) => setData((p) => ({ ...p, company: e.target.value }))}
            autoComplete="organization"
          />
        </div>
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Email
          </label>
          <input
            className="field"
            placeholder="vous@exemple.com"
            type="email"
            value={data.email}
            onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))}
            autoComplete="email"
            required
          />
        </div>
        <div>
          <label
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            WhatsApp
          </label>
          <input
            className="field"
            placeholder="+237 ..."
            value={data.phone}
            onChange={(e) => setData((p) => ({ ...p, phone: e.target.value }))}
            autoComplete="tel"
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Secteur d'activité
        </label>
        <select
          className="field"
          value={data.sector}
          onChange={(e) => setData((p) => ({ ...p, sector: e.target.value }))}
        >
          <option value="">Choisir votre secteur…</option>
          <option value="BTP / Construction">BTP / Construction</option>
          <option value="Immobilier">Immobilier</option>
          <option value="Services">Services</option>
          <option value="Commerce">Commerce</option>
          <option value="Autre">Autre</option>
        </select>
      </div>

      <div className="mt-4">
        <label
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Budget estimé
        </label>
        <select
          className="field"
          value={data.budget}
          onChange={(e) => setData((p) => ({ ...p, budget: e.target.value }))}
        >
          <option value="">Sélectionner une fourchette…</option>
          <option value="Moins de 200 000 FCFA">Moins de 200 000 FCFA</option>
          <option value="200 000 – 500 000 FCFA">200 000 – 500 000 FCFA</option>
          <option value="500 000 – 1 000 000 FCFA">500 000 – 1 000 000 FCFA</option>
          <option value="Plus de 1 000 000 FCFA">Plus de 1 000 000 FCFA</option>
        </select>
      </div>

      <div className="mt-4">
        <label
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Message
        </label>
        <textarea
          className="field min-h-32 resize-y"
          placeholder="Décrivez votre besoin, vos délais et vos objectifs…"
          value={data.message}
          onChange={(e) => setData((p) => ({ ...p, message: e.target.value }))}
          required
        />
      </div>

      {error ? (
        <div className="mt-4 text-sm" style={{ color: 'var(--accent-coral)' }}>
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        className="btn btn-accent mt-6 w-full sm:w-auto"
        style={{ padding: '0.85rem 2rem', opacity: submitting ? 0.85 : 1 }}
        disabled={submitting}
      >
        {submitting ? 'Ouverture de WhatsApp…' : 'Obtenir une estimation gratuite →'}
      </button>
    </form>
  );
}
