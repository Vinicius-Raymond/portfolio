import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Vinícius Raymond — Fotografia e Vídeo", short_name: "Vinícius Raymond", description: "Fotógrafo e videomaker em São Paulo.", start_url: "/", display: "standalone", background_color: "#191A1C", theme_color: "#191A1C", lang: "pt-BR", icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }] };
}
