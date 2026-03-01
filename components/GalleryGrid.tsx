import Link from "next/link";
import type { WorkItem } from "../lib/work";

export default function GalleryGrid({
  basePath,
  items,
}: {
  basePath: string;
  items: WorkItem[];
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 18,
      }}
    >
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`${basePath}/${item.slug}`}
          style={{
            textDecoration: "none",
            color: "#111",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 14,
            overflow: "hidden",
            background: "#fff",
          }}
        >
          <div
            style={{
              aspectRatio: "4 / 3",
              background: "rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              color: "rgba(0,0,0,0.55)",
            }}
          >
            {item.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.cover}
                alt={item.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              "No image"
            )}
          </div>
          <div style={{ padding: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>{item.title}</div>
            <div style={{ fontSize: 13, color: "rgba(0,0,0,0.65)" }}>
              {item.year ? item.year : ""}
              {item.year && item.medium ? " • " : ""}
              {item.medium ? item.medium : ""}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}