"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// O conteúdo nasce visível no HTML: sem JavaScript, ou se algo falhar, nada fica escondido.
// O movimento tem três papéis: dar profundidade às fotos, conduzir a leitura das três
// perguntas e "acender" a seção de contato. Tudo some com prefers-reduced-motion.
export default function Animations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Fotos: a câmera recua devagar dentro da moldura
      gsap.utils.toArray<HTMLElement>(".frame img, .break img").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.14 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom 40%", scrub: true },
          },
        );
      });

      // Três perguntas: cada verbo escurece quando chega a vez dele
      gsap.utils.toArray<HTMLElement>(".verb__title").forEach((el) => {
        gsap.fromTo(
          el,
          { color: "#8a8a8a" },
          {
            color: "#0a0a0a",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 88%", end: "top 52%", scrub: true },
          },
        );
      });

      // Contato: a luz se abre até ocupar a tela inteira
      gsap.fromTo(
        ".contact",
        { clipPath: "inset(0% 12% 0% 12%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: { trigger: ".contact", start: "top bottom", end: "top 45%", scrub: true },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return null;
}
