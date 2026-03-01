import GalleryGrid from "../../components/GalleryGrid";
import { INSTALLATION } from "../../lib/work";

export default function InstallationPage() {
  return (
    <main style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 980, margin: "0 auto" }}>
        <h1 style={h1}>Installation</h1>
        <GalleryGrid basePath="/installation" items={INSTALLATION} />
      </div>
    </main>
  );
}

const h1: React.CSSProperties = {
  fontSize: 28,
  fontWeight: 650,
  margin: "0 0 18px",
};