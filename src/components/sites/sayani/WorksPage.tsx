/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { coverOf, projects, totalPieces } from "./data";
import { SiteChrome } from "./SiteChrome";
import { SiteFooter } from "./SiteFooter";
import s from "./site.module.css";

export function WorksPage() {
  return (
    <div className={s.page}>
      <SiteChrome />
      <main className={s.worksMain}>
        <header className={s.pageHead} data-fade>
          <div className={s.label}>(Works)</div>
          <h1 className={s.pageTitle}>
            Selected work <span className={s.number}>({projects.length})</span>
          </h1>
          <p className={`${s.lead} ${s.pageIntro}`}>
            {totalPieces} pieces across ten projects: e-commerce listings, social campaigns, logos, print,
            one app and some personal illustration.
          </p>
        </header>

        <ul className={s.workGrid}>
          {projects.map((p, i) => {
            const cover = coverOf(p);
            return (
              <li key={p.slug} data-fade>
                <Link href={`/works/${p.slug}`} className={s.workCard} data-cursor="View" data-transition>
                  <span className={s.workThumb} data-ripple>
                    <img
                      src={cover.thumb}
                      alt={p.title}
                      loading={i < 3 ? "eager" : "lazy"}
                      style={{ objectPosition: p.coverPosition }}
                    />
                  </span>
                  <span className={s.workMeta}>
                    <span className={s.title}>{p.title}</span>
                    <span className={s.label}>{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className={`${s.workSub} ${s.label}`}>
                    {p.category} / {p.images.length} pieces
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
      <SiteFooter current="works" />
    </div>
  );
}
