import { ImageResponse } from "next/og";

export const alt = "Vinícius Raymond — Fotógrafo e videomaker em São Paulo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#191A1C", color: "#F1F0EA", padding: 64 }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#DE4539", textTransform: "uppercase" }}>Fotógrafo e videomaker · São Paulo</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 150, fontWeight: 800, lineHeight: 0.9, textTransform: "uppercase" }}>
          <span>Vinícius</span>
          <span style={{ color: "#DE4539" }}>Raymond</span>
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>Do treino ao palco, da obra ao evento.</div>
      </div>
    ),
    size
  );
}
