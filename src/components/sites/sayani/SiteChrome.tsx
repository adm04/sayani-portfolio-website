"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CITY, CV_URL, EMAIL, NAME, navItems } from "./data";
import { LocalTime } from "./LocalTime";
import s from "./site.module.css";

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h12M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function SiteChrome() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className={`${s.header} ${open ? s.menuOpen : ""}`} data-site-header>
        <Link href="/" className={`${s.label} ${s.link}`}>
          {NAME}®
        </Link>
        <div className={`${s.label} ${s.headerMid}`}>
          <span>{CITY}</span>
          <LocalTime seconds />
        </div>
        <div className={`${s.label} ${s.headerStatus}`}>
          <span className={s.dot} />
          Open to new roles
        </div>
        <button
          type="button"
          className={`${s.menuButton} ${s.label}`}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={s.menuLabel}>
            <span>Menu</span>
            <span>Close</span>
          </span>
          <svg className={s.plus} viewBox="0 0 11 11" aria-hidden="true">
            <path d="M5.5 0v11M0 5.5h11" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
      </header>

      <div
        id="site-menu"
        className={`${s.overlay} ${open ? s.overlayOpen : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className={s.overlayMedia}>
          {navItems.map((item, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={item.label} src={item.image} alt="" data-active={i === active} />
          ))}
        </div>
        <div className={s.overlayPanel}>
          <nav>
            <ul className={s.navList}>
              {navItems.map((item, i) => (
                <li key={item.label} className={s.navItem}>
                  {item.href === CV_URL ? (
                    <a
                      href={CV_URL}
                      download="Sayani_Ghosh_CV.pdf"
                      className={s.navLink}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                    >
                      <span className={s.number}>({item.n})</span>
                      <span className={s.title}>{item.label}</span>
                      <ArrowRight className={s.navArrow} />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={s.navLink}
                      onMouseEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      onClick={() => setOpen(false)}
                    >
                      <span className={s.number}>({item.n})</span>
                      <span className={s.title}>{item.label}</span>
                      <ArrowRight className={s.navArrow} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className={`${s.overlayFoot} ${s.label}`}>
            <a href={`mailto:${EMAIL}`} className={s.link}>
              {EMAIL}
            </a>
            <div>
              <a href={CV_URL} className={s.link} target="_blank" rel="noreferrer">
                Download CV
              </a>
            </div>
            <div className={s.overlayMeta}>
              <span>{CITY}</span>
              <LocalTime seconds />
              <span>© 2026</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
