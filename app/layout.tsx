import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { site, wa } from "@/lib/content";
import Rec from "@/components/Rec";
import Motion from "@/components/Motion";

const font = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz", "wdth"], variable: "--font-bricolage", display: "swap" });

const title = "Vinícius Raymond | Fotógrafo e Videomaker em São Paulo";
const description = "Fotografia e vídeo para esportes, eventos, moda, gastronomia, publicidade e obras em todo o estado de São Paulo. Veja o portfólio e peça seu orçamento pelo WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Vinícius Raymond" },
  description,
  applicationName: "Vinícius Raymond",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ["fotógrafo", "videomaker", "fotografia de eventos", "fotografia esportiva", "vídeo institucional", "fotografia gastronômica", "fotografia de obras", "São Paulo", "Marília"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 } },
  openGraph: { type: "website", url: "/", siteName: "Vinícius Raymond", title, description, locale: "pt_BR" },
  twitter: { card: "summary_large_image", title, description },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION },
  formatDetection: { telephone: false },
  // Google exige favicon em múltiplos de 48px, em URL estável e rastreável.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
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
