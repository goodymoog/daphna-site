export default function ResumePage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={h1}>Resume</h1>
        <p style={p}>
          Paste resume text here, or link a PDF in /public (e.g. /resume.pdf).
        </p>
      </div>
    </main>
  );
}

const h1: React.CSSProperties = { fontSize: 28, fontWeight: 650, margin: "0 0 14px" };
const p: React.CSSProperties = { fontSize: 16, lineHeight: 1.7, color: "rgba(0,0,0,0.78)" };