"use client";
import Image from "next/image";
import { useState } from "react";

// Capa + botão de play. O player do YouTube só é carregado depois do clique (nada pesado no carregamento da página).
export default function YouTube({ id, start = 0, title }: { id: string; start?: number; title: string }) {
  const [on, setOn] = useState(false);
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  return (
    <div>
      <div className="yt" data-c="play">
        {on ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0${start ? `&start=${start}` : ""}`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" onClick={() => setOn(true)} aria-label={`Reproduzir vídeo: ${title}`}>
            <Image src={src} alt="" fill sizes="(max-width:760px) 92vw, 46vw" onError={() => { if (src.includes("maxres")) setSrc(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`); }} />
            <span className="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l16 9-16 9z" /></svg></span>
          </button>
        )}
      </div>
      <p className="ytc">{title}</p>
    </div>
  );
}
