// components/SignatureFooter.tsx
// Pied de page avec la signature néon "by BAKOURI Lamine" (s'allume et s'éteint).
// À monter UNE fois dans app/layout.tsx, après {children}.
// Le CSS est dans signature.css (à importer dans app/globals.css).

export default function SignatureFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="sig-footer" aria-label="Pied de page et signature">
      <div className="sig-line-glow" aria-hidden="true" />

      <p className="sig-title">INSFP 2026/2027 – Cisco de A à Z</p>

      <div className="sig-wrap">
        <span className="sig-led" aria-hidden="true" />
        <span className="sig-text">
          <span className="sig-by">by</span>{" "}
          <span className="sig-name">BAKOURI Lamine</span>
        </span>
        <span className="sig-led" aria-hidden="true" />
      </div>

      <p className="sig-copy">© {year} · Tous droits réservés</p>
    </footer>
  );
}
