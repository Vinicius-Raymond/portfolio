"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Toda a animação do site vive aqui: GSAP + ScrollTrigger (scroll) e cursor contextual.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const $ = (s: string) => document.querySelector<HTMLElement>(s);
    const $$ = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
    const off: (() => void)[] = [];

    const ctx = gsap.context(() => {
      // Cursor contextual (somente com mouse; no celular a barra #dock cumpre esse papel)
      const c = $("#cur");
      if (c && matchMedia("(hover:hover)").matches) {
        const x = gsap.quickTo(c, "x", { duration: 0.25 }), y = gsap.quickTo(c, "y", { duration: 0.25 });
        const move = (e: PointerEvent) => { c.style.opacity = "1"; x(e.clientX); y(e.clientY); };
        addEventListener("pointermove", move); off.push(() => removeEventListener("pointermove", move));
        $$("[data-c]").forEach((el) => {
          const on = () => { c.textContent = el.dataset.c ?? ""; c.classList.add("big"); };
          const out = () => { c.textContent = ""; c.classList.remove("big"); };
          el.addEventListener("pointerenter", on); el.addEventListener("pointerleave", out);
          off.push(() => { el.removeEventListener("pointerenter", on); el.removeEventListener("pointerleave", out); });
        });
      }

      gsap.to("#bar", { scaleX: 1, ease: "none", scrollTrigger: { scrub: 0.3, start: 0, end: "max" } });

      // Barra do celular: mostra a seção atual
      $$("section[data-name]").forEach((s) =>
        ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: (t) => { const dn = $("#dn"); if (t.isActive && dn) dn.textContent = s.dataset.name ?? ""; } })
      );

      // Hero: o mundo começa de cabeça para baixo (180°) e desvira com o scroll
      const m = innerWidth < 760;
      gsap.set(".world", { rotation: 180, scale: 0.7, transformOrigin: "50% 50%" });
      gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: "#hero", start: "top top", end: "+=" + (m ? 200 : 260) + "%", scrub: 0.7, pin: true, anticipatePin: 1 } })
        .to(".world", { rotation: 0, duration: 2.4, ease: "power3.inOut" }, 0)
        .to(".world", { scale: 1, duration: 2.8, ease: "power2.out" }, 0)
        .to(".world", { rotation: -2.5, duration: 0.25, ease: "power1.out" }, 2.4)
        .to(".world", { rotation: 0, duration: 0.45, ease: "elastic.out(1,.4)" }, 2.65);

      // Galeria: revelação suave + parallax interno
      $$(".gal figure,.mini figure").forEach((f) => {
        gsap.from(f, { clipPath: "inset(14% 0 0 0)", opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: f, start: "top 88%" } });
        const img = f.querySelector("img");
        const k = f.closest(".mini") ? 0.5 : 1; // peças pequenas: parallax mais suave, para não cortar rostos
        if (img) gsap.fromTo(img, { scale: 1 + 0.1 * k, yPercent: -4 * k }, { yPercent: 4 * k, ease: "none", scrollTrigger: { trigger: f, scrub: true, start: "top bottom", end: "bottom top" } });
      });
      // Mosaico: as fotos entram em sequência, levemente inclinadas, e a imagem de cada peça tem parallax
      gsap.set(".mt", { opacity: 0, y: 90, scale: 0.88, rotation: (i: number) => (i % 2 ? 4 : -4) });
      ScrollTrigger.batch(".mt", { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, scale: 1, rotation: 0, stagger: 0.09, duration: 1, ease: "power3.out", overwrite: true }) });
      $$(".mt").forEach((t) => { const im = t.querySelector("img"); if (im) gsap.fromTo(im, { scale: 1.15, yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: t, scrub: true, start: "top bottom", end: "bottom top" } }); });
      $$(".info,.reel,.scols>div,#about .pic,.cmp").forEach((e) => gsap.from(e, { y: 50, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: e, start: "top 90%" } }));
      $$("h2").forEach((e) => gsap.from(e, { yPercent: 30, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: e, start: "top 88%" } }));
    });

    return () => { ctx.revert(); off.forEach((f) => f()); };
  }, []);
  return null;
}
