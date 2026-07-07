import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "2rem",
        background: "var(--bg)",
        color: "var(--text)",
      }}
    >
      <div className="section-label mb-3">Erreur 404</div>
      <h1 className="display-text text-4xl sm:text-5xl" style={{ marginBottom: "1rem" }}>
        Cette page n&apos;existe pas
      </h1>
      <p style={{ maxWidth: 420, color: "var(--text-2)", marginBottom: "2rem", lineHeight: 1.6 }}>
        Le lien que vous avez suivi est peut-être obsolète, ou l&apos;adresse a été mal saisie.
      </p>
      <Link href="/" className="btn btn-accent" style={{ padding: "0.85rem 1.6rem" }}>
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
