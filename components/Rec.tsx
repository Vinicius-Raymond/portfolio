"use client";
import { useEffect, useRef } from "react";

export default function Rec() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const t0 = performance.now();
    const p2 = (n: number) => String(n).padStart(2, "0");
    const id = setInterval(() => {
      const f = Math.floor((performance.now() - t0) / 40), s = Math.floor(f / 25);
      if (ref.current) ref.current.textContent = `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}:${p2(f % 25)}`;
    }, 40);
    return () => clearInterval(id);
  }, []);
  return <span ref={ref}>00:00:00:00</span>;
}
