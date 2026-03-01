import { notFound } from "next/navigation";
import { VIDEO } from "../../../lib/work";

export default function VideoDetail({ params }: { params: { slug: string } }) {
  const item = VIDEO.find((x) => x.slug === params.slug);
  if (!item) return notFound();

  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={h1}>{item.title}</h1>
        <div style={meta}>
          {item.year ? item.year : ""}{item.year && item.medium ? " • " : ""}{item.medium ? item.medium : ""}
        </div>
        {item.description ? <p style={p}>{item.description}</p> : null}

        {item.videoUrl ? (
          <a href={item.videoUrl} target="_blank" rel="noreferrer" style={link}>
            Watch video ↗
          </a>
        ) : null}
      </div>
    </main>
  );
}

const h1: React.CSSProperties = { fontSize: 34, fontWeight: 650, margin: "0 0 8px" };
const meta: React.CSSProperties = { fontSize: 14, color: "rgba(0,0,0,0.65)", marginBottom: 16 };
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: "rgba(0,0,0,0.78)" };
const link: React.CSSProperties = { display: "inline-block", marginTop: 10, textDecoration: "none", color: "#111", borderBottom: "1px solid rgba(0,0,0,0.25)" };