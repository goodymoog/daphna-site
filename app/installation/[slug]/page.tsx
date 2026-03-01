import { notFound } from "next/navigation";
import { INSTALLATION } from "../../../lib/work";

export default function InstallationDetail({ params }: { params: { slug: string } }) {
  const item = INSTALLATION.find((x) => x.slug === params.slug);
  if (!item) return notFound();

  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <h1 style={h1}>{item.title}</h1>
        <div style={meta}>
          {item.year ? item.year : ""}{item.year && item.medium ? " • " : ""}{item.medium ? item.medium : ""}
        </div>
        {item.description ? <p style={p}>{item.description}</p> : null}

        <div style={grid}>
          {(item.images?.length ? item.images : item.cover ? [item.cover] : []).map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" style={img} />
          ))}
        </div>
      </div>
    </main>
  );
}

const h1: React.CSSProperties = { fontSize: 34, fontWeight: 650, margin: "0 0 8px" };
const meta: React.CSSProperties = { fontSize: 14, color: "rgba(0,0,0,0.65)", marginBottom: 16 };
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: "rgba(0,0,0,0.78)" };
const grid: React.CSSProperties = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14, marginTop: 18 };
const img: React.CSSProperties = { width: "100%", height: "auto", borderRadius: 14, border: "1px solid rgba(0,0,0,0.08)" };