import Link from "next/link";
import { SITE } from "../lib/site";

export default function Home() {
  return (
    <main style={{ padding: "56px 24px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <div style={{ maxWidth: 720 }}>
          <h1 style={{ fontSize: 42, fontWeight: 650, letterSpacing: "-0.02em", margin: 0 }}>
            {SITE.name}
          </h1>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: "rgba(0,0,0,0.75)", marginTop: 14 }}>
            {SITE.tagline}
          </p>

          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 22 }}>
            <Link href="/video" style={btnStyle}>View work</Link>
            <Link href="/contact" style={btnStyleGhost}>Contact</Link>
          </div>
        </div>

        <div
          style={{
            marginTop: 36,
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 18,
            overflow: "hidden",
            background: "rgba(0,0,0,0.03)",
            aspectRatio: "16 / 7",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(0,0,0,0.55)",
            fontSize: 13,
          }}
        >
          {/* Replace with a hero image later: /images/hero.jpg */}
          Hero image placeholder (drop /public/images/hero.jpg)
        </div>
      </div>
    </main>
  );
}

const btnStyle: React.CSSProperties = {
  textDecoration: "none",
  background: "#111",
  color: "#fff",
  padding: "10px 14px",
  borderRadius: 999,
  fontSize: 14,
};

const btnStyleGhost: React.CSSProperties = {
  textDecoration: "none",
  background: "transparent",
  color: "#111",
  padding: "10px 14px",
  borderRadius: 999,
  border: "1px solid rgba(0,0,0,0.18)",
  fontSize: 14,
};