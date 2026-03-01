import { SITE } from "../lib/site";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(0,0,0,0.08)",
        marginTop: 64,
      }}
    >
      <div
        style={{
          maxWidth: 980,
          margin: "0 auto",
          padding: "28px 24px",
          fontSize: 13,
          color: "rgba(0,0,0,0.65)",
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>© {new Date().getFullYear()} {SITE.name}</div>
        <div>{SITE.email}</div>
      </div>
    </footer>
  );
}