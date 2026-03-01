import GalleryGrid from "../../components/GalleryGrid";
import { VIDEO } from "../../lib/work";

export default function VideoPage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h1 style={h1}>Video</h1>
        <GalleryGrid basePath="/video" items={VIDEO} />
      </div>
    </main>
  );
}

const h1: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 650,
  margin: "0 0 18px",
};