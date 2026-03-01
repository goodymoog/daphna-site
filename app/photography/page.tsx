import GalleryGrid from "../../components/GalleryGrid";
import { PHOTOGRAPHY } from "../../lib/work";

export default function PhotographyPage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h1 style={h1}>Photography</h1>
        <GalleryGrid basePath="/photography" items={PHOTOGRAPHY} />
      </div>
    </main>
  );
}

const h1: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 650,
  margin: "0 0 18px",
};