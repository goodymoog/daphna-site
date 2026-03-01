export default function ReferencesPage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={h1}>References</h1>
        <p style={p}>
          Add exhibition list, press, references, or testimonials here.
        </p>
      </div>
    </main>
  );
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 650, margin: "0 0 14px" };
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: "rgba(0,0,0,0.78)" };