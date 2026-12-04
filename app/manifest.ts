import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Vinícius Raymond — Fotografia e Vídeo", short_name: "Vinícius Raymond", description: "Fotógrafo e videomaker em São Paulo.", start_url: "/", display: "standalone", background_color: "#191A1C", theme_color: "#191A1C", lang: "pt-BR" };
}
