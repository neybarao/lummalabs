"use client";

import { useEffect, useRef } from "react";
import type { LummaStarBGInstance, LummaStarBGOptions } from "./lib/lumma-star-bg";

// Config aprovada pelo Ney em 11/11/2026 é o padrão do componente. No manifesto a estrela
// fica à direita do texto; em retrato (celular), ocupa o topo da seção, acima do título.
const PORTRAIT: LummaStarBGOptions = { size: 0.85, x: 0.62, y: 0.16, particles: 0.5 };
const LANDSCAPE: LummaStarBGOptions = { size: 1.15, x: 0.8, y: 0.5, particles: 0.65 };

export default function StarBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let bg: LummaStarBGInstance | null = null;
    let cancelled = false;
    const mq = window.matchMedia("(orientation: portrait) and (max-width: 860px)");
    const apply = () => bg?.set(mq.matches ? PORTRAIT : LANDSCAPE);

    // Só carrega o WebGL quando a seção está perto de aparecer.
    const load = () => import("./lib/lumma-star-bg.js").then(() => {
      const Ctor = window.LummaStarBG;
      if (cancelled || !ref.current || !Ctor) return;
      try {
        bg = new Ctor(ref.current, mq.matches ? PORTRAIT : LANDSCAPE);
        if (bg.supported) ref.current.classList.add("is-ready");
      } catch {
        ref.current.classList.add("no-webgl2");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        load();
      },
      { rootMargin: "600px" },
    );
    if (ref.current) io.observe(ref.current);

    mq.addEventListener("change", apply);
    return () => {
      cancelled = true;
      io.disconnect();
      mq.removeEventListener("change", apply);
      bg?.destroy();
    };
  }, []);

  return <canvas ref={ref} className="star-canvas" aria-hidden="true" />;
}
