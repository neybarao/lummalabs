"use client";

import { useEffect, useRef } from "react";
import type { StarFlow, StarLayout } from "./lib/star-flow";

// No celular a estrela fica inteira acima do título (o espaço vem do padding de .manifesto__inner);
// no desktop, inteira à direita do texto.
const layout: StarLayout = (w, h) => {
  if (w <= 860) {
    const r = Math.min(158, w * 0.42);
    return { x: w - r - 16, y: r + 44, r };
  }
  const r = Math.min(w * 0.205, h * 0.46);
  return { x: w - r - w * 0.03, y: h * 0.46, r };
};

export default function StarBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let star: StarFlow | null = null;
    let cancelled = false;

    // Só carrega o WebGL quando a seção está perto de aparecer.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        import("./lib/star-flow").then(({ StarFlow }) => {
          if (cancelled) return;
          try {
            star = new StarFlow(canvas, layout);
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
