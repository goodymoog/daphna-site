import { SITE } from "../../lib/site";

export default function ContactPage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={h1}>Contact</h1>
        <p style={p}>
          For inquiries, email:{" "}
          <a href={`mailto:${SITE.email}`} style={link}>
            {SITE.email}
          </a>
        </p>
      </div>
    </main>
  );
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 650, margin: "0 0 14px" };
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: "rgba(0,0,0,0.78)" };
const link: React.CSSProperties = { color: "#111", textDecoration: "none", borderBottom: "1px solid rgba(0,0,0,0.25)" };