"use client";
import { useEffect, useState } from "react";

type P = { src: string; alt: string; title?: string; desc?: string; camera?: string; date?: string };

export default function Lightbox({ photos }: { photos: P[] }) {
  const [i, setI] = useState<number | null>(null);
  const n = photos.length;

  useEffect(() => {
    const idxOf = (el: EventTarget | null) => {
      const t = (el as HTMLElement | null)?.closest?.<HTMLElement>("[data-idx]");
      return t ? Number(t.dataset.idx) : null;
    };
    const onClick = (e: MouseEvent) => { const k = idxOf(e.target); if (k !== null) setI(k); };
    const onKey = (e: KeyboardEvent) => {
      if (i === null) {
        const k = idxOf(e.target);
        if (k !== null && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); setI(k); }
        return;
      }
      if (e.key === "Escape") setI(null);
      if (e.key === "ArrowLeft") setI((i + n - 1) % n);
      if (e.key === "ArrowRight") setI((i + 1) % n);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); };
  }, [i, n]);

  useEffect(() => {
    document.body.style.overflow = i === null ? "" : "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [i]);

  if (i === null) return null;
  const p = photos[i];
  return (
    <div id="lb" className="on" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={(e) => { if (e.target === e.currentTarget) setI(null); }}>
      <button className="x" aria-label="Fechar" onClick={() => setI(null)} autoFocus>×</button>
      <button className="pv" aria-label="Anterior" onClick={() => setI((i + n - 1) % n)}>‹</button>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.src} alt={p.alt} />
      <button className="nx" aria-label="Próxima" onClick={() => setI((i + 1) % n)}>›</button>
      {(p.title || p.desc || p.camera || p.date) && (
        <div className="cap2">{p.title && <b>{p.title}</b>}{p.desc && <p>{p.desc}</p>}<small>{[p.camera, p.date].filter(Boolean).join(" · ")}</small></div>
      )}
    </div>
  );
}
