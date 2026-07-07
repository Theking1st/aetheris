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
  honeypot: string; // anti-spam : champ caché, doit rester vide
};

const initialData: ContactFormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  sector: '',
  budget: '',
  message: '',
  honeypot: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const [data, setData] = useState<ContactFormData>(initialData);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string>('');

  const canSubmit = useMemo(() => {
    return data.name.trim().length > 1 && /.+@.+\..+/.test(data.email.trim()) && data.message.trim().length > 5;
  }, [data.email, data.message, data.name]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');

    if (!canSubmit) {
      setStatus('error');
      setError('Merci de renseigner au minimum votre nom, un email valide et un message.');
      return;
    }

    setStatus('submitting');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({ ok: false }));

      if (res.ok && json.ok) {
        setStatus('success');
        setData(initialData);
        return;
      }

      // L'email n'a pas pu être envoyé (service non configuré, erreur réseau, etc.)
      setStatus('error');
      setError(
        json?.error ||
          "L'envoi de votre message a échoué. Merci de réessayer dans un instant."
      );
    } catch {
      setStatus('error');
      setError("Erreur réseau : votre message n'a pas pu être envoyé. Merci de réessayer.");
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '0.75rem',
          padding: '2rem 0',
        }}
      >
        <div
          className="icon-blob"
          style={{ width: 48, height: 48, background: 'rgba(5,150,105,0.12)', fontSize: '1.4rem' }}
          aria-hidden
        >
          ✅
        </div>
        <h3 className="display-text" style={{ fontSize: '1.15rem' }}>
          Message envoyé, merci !
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-2)', lineHeight: 1.6 }}>
          Votre message a bien été envoyé par email. Nous revenons vers vous sous 24h ouvrées.
        </p>
        <button
          type="button"
          className="btn btn-ghost mt-2"
          style={{ padding: '0.65rem 1.25rem' }}
          onClick={() => setStatus('idle')}
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {/* Honeypot anti-spam : invisible pour un humain, rempli par les bots */}
      <input
        type="text"
        name="website"
        value={data.honeypot}
        onChange={(e) => setData((p) => ({ ...p, honeypot: e.target.value }))}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="cf-name"
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Nom complet
          </label>
          <input
            id="cf-name"
            className="field"
            placeholder="Jean Dupont"
            value={data.name}
            onChange={(e) => setData((p) => ({ ...p, name: e.target.value }))}
            autoComplete="name"
            required
            aria-required="true"
          />
        </div>
        <div>
          <label
            htmlFor="cf-company"
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Société
          </label>
          <input
            id="cf-company"
            className="field"
            placeholder="Optionnel"
            value={data.company}
            onChange={(e) => setData((p) => ({ ...p, company: e.target.value }))}
            autoComplete="organization"
          />
        </div>
        <div>
          <label
            htmlFor="cf-email"
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            Email
          </label>
          <input
            id="cf-email"
            className="field"
            placeholder="vous@exemple.com"
            type="email"
            value={data.email}
            onChange={(e) => setData((p) => ({ ...p, email: e.target.value }))}
            autoComplete="email"
            required
            aria-required="true"
          />
        </div>
        <div>
          <label
            htmlFor="cf-phone"
            className="block text-xs font-semibold mb-2"
            style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
          >
            WhatsApp
          </label>
          <input
            id="cf-phone"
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
          htmlFor="cf-sector"
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Secteur d&apos;activité
        </label>
        <select
          id="cf-sector"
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
          htmlFor="cf-budget"
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Budget estimé
        </label>
        <select
          id="cf-budget"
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
          htmlFor="cf-message"
          className="block text-xs font-semibold mb-2"
          style={{ color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Message
        </label>
        <textarea
          id="cf-message"
          className="field min-h-32 resize-y"
          placeholder="Décrivez votre besoin, vos délais et vos objectifs…"
          value={data.message}
          onChange={(e) => setData((p) => ({ ...p, message: e.target.value }))}
          required
          aria-required="true"
        />
      </div>

      {status === 'error' && error ? (
        <div role="alert" className="mt-4 text-sm" style={{ color: 'var(--accent-coral)' }}>
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        className="btn btn-accent mt-6 w-full sm:w-auto"
        style={{ padding: '0.85rem 2rem', opacity: status === 'submitting' ? 0.85 : 1 }}
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Envoi en cours…' : 'Obtenir une estimation gratuite →'}
      </button>

      <p style={{ marginTop: '0.75rem', fontSize: '0.72rem', color: 'var(--text-light)' }}>
        Votre message est envoyé directement par email à notre équipe.
      </p>
    </form>
  );
}
