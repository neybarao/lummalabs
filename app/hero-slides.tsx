"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { heroSlides } from "./content";
import { heroBlur } from "./fotos-blur";

const EVERY = 5200; // ms em cada foto

function sources(file: string) {
  return {
    wide: [1024, 1366, 1672].map((w) => `/fotos/${file}-${w}.webp ${w}w`).join(", "),
    tall: [480, 640, 828, 1024].map((w) => `/fotos/${file}-v-${w}.webp ${w}w`).join(", "),
  };
}

// Fotos de fundo do hero, com troca suave e numeração, como no portfólio do Ney.
// O texto do hero entra como children, entre as fotos e a numeração, para a ordem de leitura e de foco.
// A primeira foto vem no HTML; as outras só carregam depois que a página terminou de abrir.
export default function HeroSlides({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const placed = useRef(0);
  const total = heroSlides.length;

  const go = useCallback((i: number) => {
    setReady(true);
    setCurrent((i + total) % total);
  }, [total]);

  useEffect(() => {
    const start = () => {
      setReady(true);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    };
    if (document.readyState === "complete") {
      const id = setTimeout(start, 0);
      return () => clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  // Passa sozinho; espera se a aba ou o hero saiu da tela, ou se a próxima foto ainda não chegou.
  useEffect(() => {
    if (!playing || !ready) return;
    const id = setInterval(() => {
      const box = root.current;
      if (!box || document.hidden || box.getBoundingClientRect().bottom < 80) return;
      const next = (current + 1) % total;
      const img = box.querySelectorAll("img")[next];
      if (img?.complete && img.naturalWidth) setCurrent(next);
    }, EVERY);
    return () => clearInterval(id);
  }, [playing, ready, current, total]);

  // O disco se estica do número antigo até o novo e depois assenta.
  useEffect(() => {
    const move = (settleNow: boolean) => {
      const buttons = nav.current?.querySelectorAll<HTMLElement>("[data-slide]");
      const el = dot.current;
      if (!buttons?.length || !el) return;
      const a = buttons[placed.current], b = buttons[current];
      const set = (x: number, w: number) => {
        el.style.transform = `translateX(${x}px)`;
        el.style.width = `${w}px`;
      };
      const from = settleNow ? b : a;
      const left = Math.min(from.offsetLeft, b.offsetLeft);
      set(left, Math.max(from.offsetLeft + from.offsetWidth, b.offsetLeft + b.offsetWidth) - left);
      placed.current = current;
      return setTimeout(() => set(b.offsetLeft, b.offsetWidth), settleNow ? 0 : 260);
    };
    const id = move(false);
    const onResize = () => move(true);
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(id);
      window.removeEventListener("resize", onResize);
    };
  }, [current]);

  // No celular dá para passar com o dedo.
  useEffect(() => {
    const hero = root.current?.parentElement;
    if (!hero) return;
    let x = 0, y = 0;
    const down = (e: TouchEvent) => { x = e.touches[0].clientX; y = e.touches[0].clientY; };
    const up = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.6) go(current + (dx < 0 ? 1 : -1));
    };
    hero.addEventListener("touchstart", down, { passive: true });
    hero.addEventListener("touchend", up, { passive: true });
    return () => {
      hero.removeEventListener("touchstart", down);
      hero.removeEventListener("touchend", up);
    };
  }, [current, go]);

  return (
    <>
      <div className="hero__media" ref={root}>
        {heroSlides.map((s, i) => {
          if (i > 0 && !ready) return null;
          const { wide, tall } = sources(s.file);
          return (
            <picture
              key={s.file}
              className={i === current ? "blur-up is-active" : "blur-up"}
              style={{ "--blur": `url(${heroBlur[s.file]})`, "--blur-tall": `url(${heroBlur[`${s.file}-v`]})`, "--focus": s.focus } as CSSProperties}
            >
              <source media="(max-width: 860px) and (orientation: portrait)" srcSet={tall} sizes="100vw" />
              <img
                suppressHydrationWarning
                src={`/fotos/${s.file}-1672.webp`}
                srcSet={wide}
                sizes="100vw"
                width={1672}
                height={941}
                alt={s.alt}
                aria-hidden={i !== current}
                fetchPriority={i === 0 ? "high" : "low"}
                decoding={i === 0 ? "sync" : "async"}
              />
            </picture>
          );
        })}
      </div>
      {children}
      <div className="hero__switch" role="group" aria-label="Fotos do topo">
        <p className="hero__showing" key={current}>{heroSlides[current].label}</p>
        <div className="hero__nav" ref={nav}>
          <span className="hero__dot" ref={dot} aria-hidden="true" />
          {heroSlides.map((s, i) => (
            <button
              key={s.file}
              type="button"
              data-slide
              className={i === current ? "is-active" : undefined}
              aria-label={`Foto ${i + 1} de ${total}: ${s.label}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => go(i)}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            className="hero__pause"
            aria-label={playing ? "Pausar a troca de fotos" : "Retomar a troca de fotos"}
            onClick={() => { setReady(true); setPlaying((p) => !p); }}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
              {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M5 2.8v10.4L13 8z" />}
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}
