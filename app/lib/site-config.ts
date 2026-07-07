/**
 * Config centralisée du site — une seule source de vérité pour les
 * coordonnées et liens réutilisés à plusieurs endroits (header, footer,
 * formulaire de contact, boutons WhatsApp, JSON-LD SEO...).
 *
 * ⚠️ À COMPLÉTER : remplacez les valeurs marquées TODO par vos vraies
 * informations avant la mise en ligne définitive.
 */

export const SITE_CONFIG = {
  name: "Aertheris",
  tagline: "Sites web & solutions digitales BTP / Immobilier",

  // TODO: remplacez par votre vrai nom de domaine une fois acheté/configuré
  url: "https://aertheris.com",

  // Coordonnées
  whatsappNumberIntl: "237690161168", // format international, sans "+", pour les liens wa.me
  whatsappDisplay: "+237 690 161 168",
  email: "leroipauler@gmail.com",

  // Localisation (pour le JSON-LD LocalBusiness / SEO local)
  city: "Garoua",
  country: "Cameroun",

  // TODO: remplacez par vos vrais comptes réseaux sociaux (ou retirez ceux inexistants)
  social: {
    linkedin: "https://www.linkedin.com",
    instagram: "https://www.instagram.com",
    facebook: "https://www.facebook.com",
  },
} as const;

export function whatsappLink(prefilledText?: string) {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumberIntl}`;
  return prefilledText ? `${base}?text=${encodeURIComponent(prefilledText)}` : base;
}
