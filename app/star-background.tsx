"use client";

import { useEffect, useRef } from "react";
import type { StarBurst, StarLayout } from "./lib/star-burst";

// No celular a estrela fica inteira acima do título (o espaço vem do padding de .manifesto__inner);
// no desktop, inteira à direita do texto.
const layout: StarLayout = (w, h) => {
  if (w <= 860) {
    const r = Math.min(158, w * 0.42);
    return { x: w - r - 16, y: r + 44, r };
  }
  const r = Math.min(w * 0.22, h * 0.46);
  return { x: w - r - w * 0.03, y: h * 0.46, r };
};

export default function StarBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let star: StarBurst | null = null;
    let cancelled = false;

    // Só carrega o WebGL quando a seção está perto de aparecer.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import("./lib/star-burst").then(({ StarBurst }) => {
          if (cancelled) return;
          try {
            star = new StarBurst(canvas, layout);
            canvas.classList.add("is-ready");
          } catch {
            // sem WebGL2 a seção fica só com o texto
          }
        });
      },
      { rootMargin: "600px" },
    );
    io.observe(canvas);

    return () => {
      cancelled = true;
      io.disconnect();
      star?.destroy();
    };
  }, []);

  return <canvas ref={ref} className="star-canvas" aria-hidden="true" />;
}
