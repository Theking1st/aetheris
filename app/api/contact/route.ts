import { NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────
// Route API : POST /api/contact
// Envoie le message du formulaire par email via Resend.
//
// Configuration requise (fichier .env.local, jamais commité) :
//   RESEND_API_KEY=re_xxxxxxxxxxxx      → clé API Resend (https://resend.com)
//   CONTACT_TO_EMAIL=leroipauler@gmail.com   → adresse qui reçoit les leads
//   CONTACT_FROM_EMAIL=onboarding@resend.dev → expéditeur vérifié dans Resend
//
// Si RESEND_API_KEY n'est pas définie, la route répond quand même
// avec succès=false et un message clair, pour ne jamais planter le
// formulaire ; le front bascule alors automatiquement sur WhatsApp.
// ─────────────────────────────────────────────────────────────

type ContactPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  sector?: string;
  budget?: string;
  message: string;
  honeypot?: string; // anti-spam, doit rester vide
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  let payload: ContactPayload;

  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Corps de requête invalide." }, { status: 400 });
  }

  // Anti-spam basique : un champ caché rempli par un bot uniquement.
  if (payload.honeypot) {
    return NextResponse.json({ ok: true }); // on répond ok pour ne pas alerter le bot
  }

  const name = (payload.name || "").trim();
  const email = (payload.email || "").trim();
  const message = (payload.message || "").trim();

  if (name.length < 2 || !isValidEmail(email) || message.length < 5) {
    return NextResponse.json(
      { ok: false, error: "Merci de renseigner un nom, un email valide et un message." },
      { status: 422 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "leroipauler@gmail.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey) {
    // Pas de clé configurée : on informe clairement le front (qui basculera sur WhatsApp)
    // plutôt que de faire planter la requête.
    return NextResponse.json(
      { ok: false, error: "Service email non configuré (RESEND_API_KEY manquante)." },
      { status: 503 }
    );
  }

  const html = `
    <h2>Nouvelle demande — site Aertheris</h2>
    <p><strong>Nom :</strong> ${escapeHtml(name)}</p>
    <p><strong>Société :</strong> ${escapeHtml(payload.company || "-")}</p>
    <p><strong>Email :</strong> ${escapeHtml(email)}</p>
    <p><strong>Téléphone / WhatsApp :</strong> ${escapeHtml(payload.phone || "-")}</p>
    <p><strong>Secteur :</strong> ${escapeHtml(payload.sector || "-")}</p>
    <p><strong>Budget :</strong> ${escapeHtml(payload.budget || "-")}</p>
    <p><strong>Message :</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Aertheris — Site web <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: `Nouvelle demande de ${name}${payload.company ? " · " + payload.company : ""}`,
        html,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend error:", errText);
      return NextResponse.json({ ok: false, error: "Échec de l'envoi de l'email." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ ok: false, error: "Erreur serveur." }, { status: 500 });
  }
}

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
