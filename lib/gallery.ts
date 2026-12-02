import { photos } from "@/lib/photos";

export type GItem = { src: string; alt: string; title?: string; desc?: string; camera?: string; date?: string };
type Meta = Record<string, { title?: string; description?: string; camera?: string; date?: string }>;

const BASE = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://rgwpnvjrwufmzaapsgoi.supabase.co";
const BUCKET = process.env.SUPABASE_BUCKET;
const KEY = process.env.SUPABASE_ANON_KEY;
const PREFIX = process.env.SUPABASE_PREFIX ?? ""; // ex.: "portfolio/" (com a barra final)
const IMG = /\.(jpe?g|png|webp|avif)$/i;

const fallback = (): GItem[] =>
  Object.entries(photos).filter(([k]) => k !== "vr").map(([, p]) => ({ src: p.src, alt: p.alt }));

// Lê as fotos do bucket do Supabase. Metadados opcionais em "metadata.json" no mesmo bucket:
// { "arquivo.jpg": { "title": "...", "description": "...", "camera": "...", "date": "2025-03-10" } }
export async function getGallery(): Promise<GItem[]> {
  if (!BUCKET) return fallback();
  const rev = { next: { revalidate: 3600 } };
  const pub = (name: string) => `${BASE}/storage/v1/object/public/${BUCKET}/${(PREFIX + name).split("/").map(encodeURIComponent).join("/")}`;
  try {
    const meta: Meta = await fetch(pub("metadata.json"), rev).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
    let names: string[] = [];
    try {
      const r = await fetch(`${BASE}/storage/v1/object/list/${BUCKET}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(KEY ? { apikey: KEY, ...(KEY.startsWith("eyJ") ? { Authorization: `Bearer ${KEY}` } : {}) } : {}) },
        body: JSON.stringify({ prefix: PREFIX, limit: 300, sortBy: { column: "name", order: "asc" } }),
        ...rev,
      });
      if (r.ok) names = ((await r.json()) as { name: string; id: string | null }[]).filter((f) => f.id && IMG.test(f.name)).map((f) => f.name);
    } catch {}
    if (!names.length) names = Object.keys(meta).filter((n) => IMG.test(n)); // sem permissão de listagem: usa o metadata.json
    if (!names.length) return fallback();
    return names.map((n) => {
      const m = meta[n] ?? {};
      return { src: pub(n), alt: m.title ?? m.description ?? "Fotografia do portfólio de Vinícius Raymond", title: m.title, desc: m.description, camera: m.camera, date: m.date };
    });
  } catch {
    return fallback();
  }
}
