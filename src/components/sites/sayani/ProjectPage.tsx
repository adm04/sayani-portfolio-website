import Link from "next/link";
import type { Project } from "./data";
import { projects } from "./data";
import { Gallery } from "./Gallery";
import { ArrowRight, SiteChrome } from "./SiteChrome";
import { SiteFooter } from "./SiteFooter";
import s from "./site.module.css";

const ONE_COLUMN = new Set(["jewellery-banners", "logo-branding", "ui-ux", "instagram-grids"]);
const TWO_COLUMN = new Set(["photobase-art", "poly-art", "printables"]);

export function ProjectPage({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const columns = ONE_COLUMN.has(project.slug) ? 1 : TWO_COLUMN.has(project.slug) ? 2 : 3;

  return (
    <div className={s.page}>
      <SiteChrome />
      <main className={s.worksMain}>
        <header className={s.projectHead} data-fade>
          <div className={s.labelBlock}>
            <Link href="/works" className={`${s.label} ${s.link}`}>
              ← All works
            </Link>
            <span className={s.labelRow}>
              <span className={s.number}>{String(index + 1).padStart(2, "0")}</span>
              <span className={s.label}>{project.category}</span>
            </span>
          </div>
          <div>
            <h1 className={s.pageTitle}>{project.title}</h1>
            <p className={`${s.lead} ${s.projectSummary}`}>{project.summary}</p>
            <dl className={s.projectFacts}>
              <div>
                <dt className={s.label}>Client</dt>
                <dd className={s.small}>{project.client}</dd>
              </div>
              <div>
                <dt className={s.label}>Discipline</dt>
                <dd className={s.small}>{project.category}</dd>
              </div>
              <div>
                <dt className={s.label}>Pieces</dt>
                <dd className={s.small}>{project.images.length}</dd>
              </div>
            </dl>
          </div>
        </header>

        <Gallery images={project.images} title={project.title} columns={columns} />

        <Link href={`/works/${next.slug}`} className={s.nextProject} data-fade>
          <span className={s.label}>Next project</span>
          <span className={s.nextTitle}>
            {next.title}
            <ArrowRight className={s.seeAllArrow} />
          </span>
        </Link>
      </main>
      <SiteFooter current="works" />
    </div>
  );
}
