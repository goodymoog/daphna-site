import Link from "next/link";

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#111",
  fontSize: 14,
  letterSpacing: "0.02em",
};

export default function Nav() {
  return (
    <nav style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
      <Link href="/" style={linkStyle}>Home</Link>
      <Link href="/video" style={linkStyle}>Video</Link>
      <Link href="/photography" style={linkStyle}>Photography</Link>
      <Link href="/installation" style={linkStyle}>Installation</Link>
      <Link href="/workshops" style={linkStyle}>Workshops</Link>
      <Link href="/resume" style={linkStyle}>Resume</Link>
      <Link href="/references" style={linkStyle}>References</Link>
      <Link href="/contact" style={linkStyle}>Contact</Link>
    </nav>
  );
}