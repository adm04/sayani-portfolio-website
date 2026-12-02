import Link from "next/link";
import { BackToTop } from "./BackToTop";
import { CITY, CV_URL, EMAIL, NAME, ROLE } from "./data";
import { LocalTime } from "./LocalTime";
import s from "./site.module.css";

export function SiteFooter({ current }: { current: "home" | "works" }) {
  return (
    <footer className={s.footer} id="contact">
      <div className={s.cta} data-fade>
        <div className={s.label}>(Contact)</div>
        <a href={`mailto:${EMAIL}`} className={s.ctaHeadline}>
          Let&apos;s work together
        </a>
        <a href={`mailto:${EMAIL}`} className={`${s.lead} ${s.ctaEmail}`}>
          {EMAIL}
        </a>
      </div>
      <div className={s.columns}>
        <div className={s.col}>
          <span className={`${s.label} ${s.labelInk}`}>{NAME}®</span>
          <span className={s.small}>{ROLE}</span>
          <span className={s.small}>{CITY}, India</span>
        </div>
        <div className={`${s.col} ${s.small}`}>
          <span className={s.label}>Pages</span>
          <Link href="/" data-current={current === "home"}>
            Home
          </Link>
          <Link href="/works" data-current={current === "works"}>
            Works
          </Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div className={`${s.col} ${s.small}`}>
          <span className={s.label}>Get in touch</span>
          <a href={`mailto:${EMAIL}`}>Email</a>
          <a href={CV_URL} target="_blank" rel="noreferrer">
            Download CV
          </a>
        </div>
        <div className={`${s.col} ${s.small}`}>
          <span className={s.label}>Languages</span>
          <span>English, Hindi, Bengali</span>
        </div>
        <div className={`${s.col} ${s.small}`}>
          <span className={s.label}>Local time</span>
          <span>
            {CITY}&nbsp;&nbsp;
            <LocalTime />
          </span>
        </div>
      </div>
      <div className={s.bottom}>
        <p className={s.wordmark}>{NAME.toUpperCase()}</p>
        <div className={`${s.bottomRow} ${s.label}`}>
          <span>© 2026 {NAME} ·</span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
