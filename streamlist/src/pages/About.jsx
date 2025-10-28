export default function About() {
  return (
    <div>
      <h2 className="row" style={{ gap: 8 }}>
        <span className="icon">info</span> About
      </h2>
      <p style={{ marginTop: 8 }}>
        StreamList is a simple list app built with React Router and Google’s Material Symbols.
        Items can be added, edited, completed, and deleted, and they persist locally in your browser.
      </p>
      <p style={{ marginTop: 8 }}>
        Security note: real systems should never store passwords in plaintext. Industry practice is to
        store only salted, one-way hashes using modern, slow/adaptive algorithms (e.g., bcrypt, scrypt,
        or Argon2) and to enforce TLS in transit and MFA for sensitive actions.
      </p>
    </div>
  );
}
