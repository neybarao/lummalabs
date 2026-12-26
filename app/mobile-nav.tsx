"use client";

import { useEffect, useState } from "react";
import { CTA_LABEL, EMAIL, NAV } from "./content";


export default function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="mobile-nav__toggle"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className={`mobile-nav__icon${open ? " is-open" : ""}`}>
          <span />
          <span />
        </span>
      </button>

      <div
        id="mobile-nav-panel"
        className={`mobile-nav__panel${open ? " is-open" : ""}`}
        inert={!open}
        role="dialog"
        aria-label="Menu principal"
      >
        <nav className="mobile-nav__list" aria-label="Principal">
          {NAV.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-nav__link"
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${0.05 + i * 0.04}s` : "0s" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            className="btn btn-accent btn-lg mobile-nav__cta"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${0.05 + NAV.length * 0.04}s` : "0s" }}
          >
            {CTA_LABEL}
          </a>
        </nav>
        <div className="mobile-nav__foot">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
    </>
  );
}
