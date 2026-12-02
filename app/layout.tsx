import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { site, wa } from "@/lib/content";
import Rec from "@/components/Rec";
import Motion from "@/components/Motion";

const font = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Vinícius Raymond — Fotografia e vídeo em São Paulo",
  description: "Fotógrafo e videomaker em São Paulo. Esporte, eventos, moda e obras, em todo o estado.",
  openGraph: { title: "Vinícius Raymond — Fotografia e vídeo", description: "Fotógrafo e videomaker em todo o estado de São Paulo.", images: ["/photos/sp7.jpg"], locale: "pt_BR", type: "website" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#191A1C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <body>
        <div id="bar" />
        <div id="cur" aria-hidden="true" />
        <header id="hud">
          <a href="#hero" aria-label="Início"><b>VR®</b></a>
          <span id="rec"><i />REC <Rec /></span>
          <a className="pill" href="#contact">Contato</a>
        </header>
        <nav id="dock" aria-label="Atalhos">
          <span><i>●</i><em id="dn" style={{ fontStyle: "normal" }}>Início</em></span>
          <a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
        </nav>
        {children}
        <Motion />
      </body>
    </html>
  );
}
