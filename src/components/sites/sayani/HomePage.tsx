/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { clients, coverOf, experience, featured, projectBySlug, projects, stripShots, tools } from "./data";
import { Hero } from "./Hero";
import { RevealText } from "./RevealText";
import { Services } from "./Services";
import { ArrowRight, SiteChrome } from "./SiteChrome";
import { SiteFooter } from "./SiteFooter";
import s from "./site.module.css";

function RollLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className={`${s.rollLink} ${s.label}`}>
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </Link>
  );
}

export function HomePage() {
  const portrait = projectBySlug("photobase-art")!.images[1];
  return (
    <div className={s.page}>
      <SiteChrome />
      <main>
        <Hero />

        <section className={s.statement}>
          <div className={s.labelBlock}>
            <span className={s.label}>(About)</span>
            <span className={s.labelRow}>
              <span className={s.number}>03</span>
              <span className={s.label}>Years in design</span>
            </span>
          </div>
          <div>
            <RevealText
              className={`${s.lead} ${s.statementText}`}
              segments={[
                { text: "I make ads, social posts and brand identities " },
                { text: "for jewellery, skincare, food and fashion brands. ", dim: true },
                { text: "Most of it has to stop a thumb mid-scroll, so I care a lot about " },
                { text: "type, colour and the first second. ", dim: true },
                { text: "I'm a graphic designer in Kolkata." },
              ]}
            />
            <RollLink href="/#about">More about me →</RollLink>
          </div>
        </section>

        <section className={s.showcase} aria-label="Selected works">
          {featured.map((p) => {
            const cover = coverOf(p);
            return (
              <Link key={p.slug} href={`/works/${p.slug}`} className={s.card} data-cursor="View" data-transition data-ripple>
                <img className={s.backdrop} src={cover.thumb} alt="" aria-hidden="true" />
                <div className={s.shade} />
                <div
                  className={`${s.media} ${p.wide ? s.mediaWide : ""}`}
                  style={{ "--ratio": Math.max(cover.w / cover.h, 0.8) } as React.CSSProperties}
                >
                  <img src={cover.src} alt={p.title} data-ripple-target style={{ objectPosition: p.coverPosition }} />
                </div>
                <div className={s.caption}>
                  <div className={s.captionHead}>
                    <span className={s.title}>{p.title}</span>
                    <span className={s.label}>{p.category}</span>
                  </div>
                  <div className={`${s.captionFoot} ${s.label}`}>
                    <span>{p.images.length} pieces</span>
                    <span>/</span>
                    <span>{p.excerpt}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        <Link href="/works" className={s.seeAll} data-fade>
          <span>
            <span className={s.title}>See all works</span>
            <span className={s.number}>({projects.length})</span>
          </span>
          <ArrowRight className={s.seeAllArrow} />
        </Link>

        <section className={s.strip} aria-label="More work">
          <div className={s.stripRot}>
            <div className={s.stripTrack}>
              {[...stripShots, ...stripShots].map(({ shot, slug }, i) => (
                <Link
                  key={`${shot.src}-${i}`}
                  href={`/works/${slug}`}
                  className={s.stripItem}
                  data-cursor="View"
                  aria-hidden={i >= stripShots.length}
                  tabIndex={i >= stripShots.length ? -1 : undefined}
                >
                  <img src={shot.thumb} alt="" loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Services />

        <section className={s.about} id="about">
          <figure className={s.portraitFigure} data-fade>
            <img className={s.portrait} src={portrait.src} alt="Vector illustration by Sayani Ghosh" />
            <figcaption className={s.label}>Vector illustration, personal work</figcaption>
          </figure>
          <div className={s.aboutContent} data-fade>
            <div className={s.label}>(About)</div>
            <RevealText
              as="div"
              className={s.lead}
              segments={[{ text: "I'm Sayani Ghosh, a graphic and visual designer working out of Kolkata." }]}
            />
            <RevealText
              className={`${s.lead} ${s.aboutMuted}`}
              segments={[
                {
                  text: "I studied music first (a B.A. and M.A. at Rabindra Bharati University), then trained in graphic design and 2D game art. For three years I've designed for agencies, across more than ten industries.",
                },
              ]}
            />
            <div className={s.experience}>
              {experience.map((e) => (
                <div key={e.years} className={s.expRow}>
                  <span className={s.label}>{e.years}</span>
                  <span className={s.small}>{e.role}</span>
                  <span className={s.small}>{e.place}</span>
                </div>
              ))}
              <div className={s.expRow}>
                <span className={s.label}>Tools</span>
                <span className={`${s.small} ${s.expWide}`}>{tools}</span>
              </div>
            </div>
            <RollLink href="/works">See the work →</RollLink>
          </div>
        </section>

        <section className={s.clients} data-fade>
          <div className={s.label}>(Brands I&apos;ve designed for)</div>
          <div className={s.clientGrid}>
            {clients.map((c) => (
              <div key={c} className={s.client}>
                {c}
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter current="home" />
    </div>
  );
}
