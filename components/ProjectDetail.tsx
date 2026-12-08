import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import s from "./ProjectDetail.module.css";
import ProjectIcon from "./ProjectIcon";
import type { Project } from "@/lib/types";
import { PROJECTS } from "@/lib/projects";
import { PROJECT_MEDIA } from "@/lib/featured";
import { primaryCat, COLORS, fmtDate, sortByDateDesc } from "@/lib/helpers";

function statusLabel(p: Project): [string, string] {
  if (p.vis === "Private") return ["private", "Private"];
  if (p.vis === "Fork") return ["fork", "Fork"];
  if (p.vis === "Standalone") return ["standalone", "Standalone"];
  return p.live ? ["live", "Live"] : ["public", "Open source"];
}

function distributionSummary(p: Project): string {
  const channels: string[] = [];
  if (p.live) channels.push("Web");
  if (p.play) channels.push("Google Play");
  if (p.store) channels.push("Microsoft Store");
  if (p.npm) channels.push("npm");
  if (p.github) channels.push("GitHub");
  return channels.length > 0 ? channels.join(" · ") : "Source-closed build";
}

export default function ProjectDetail({ project: p }: { project: Project }) {
  const cat = primaryCat(p);
  const [sc, sl] = statusLabel(p);
  const media = PROJECT_MEDIA[p.slug];
  const related = sortByDateDesc(
    PROJECTS.filter((x) => x.slug !== p.slug && primaryCat(x) === cat)
  ).slice(0, 3);

  return (
    <article
      className={s.detail}
      style={{ "--cat": COLORS[cat] } as React.CSSProperties}
    >
      <div className="wrap">
        <div className={s.crumbRow}>
          <Link href="/#projects" className={s.back}>
            <ArrowLeft size={15} weight="bold" aria-hidden="true" />
            All projects
          </Link>
          <span className={s.crumbSep} aria-hidden="true">
            /
          </span>
          <span className={s.crumbCat}>{cat}</span>
        </div>

        <div className={s.heroGrid}>
          <div className={s.mainCol}>
            <div className={s.badges}>
              {p.vis !== "Private" && (
                <span className={`${s.status} ${s[sc]}`}>
                  {sc === "live" && <span className={s.dot} aria-hidden="true" />}
                  {sl}
                </span>
              )}
              {p.cats.map((c) => (
                <span key={c} className={s.catBadge}>
                  {c}
                </span>
              ))}
              {p.play && <span className={s.platformBadge}>Android</span>}
              {p.store && <span className={s.platformBadge}>Windows Store</span>}
            </div>

            <div className={s.titleRow}>
              <span className={s.iconTile} aria-hidden="true">
                <ProjectIcon slug={p.slug} size={28} />
              </span>
              <h1 className={s.title}>{p.name}</h1>
            </div>

            <p className={s.tagline}>{p.tagline}</p>
            <p className={s.desc}>{p.desc}</p>

            <div className={s.links}>
              {p.live && (
                <a
                  className={s.primary}
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              )}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
              {p.npm && (
                <a href={p.npm} target="_blank" rel="noopener noreferrer">
                  npm package
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
              {p.play && (
                <a href={p.play} target="_blank" rel="noopener noreferrer">
                  Google Play
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
              {p.store && (
                <a href={p.store} target="_blank" rel="noopener noreferrer">
                  Microsoft Store
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <aside className={s.specCard} aria-label="Project specifications">
            <div className={s.specHead}>Specifications</div>
            <dl className={s.specList}>
              <div className={s.specRow}>
                <dt>Shipped</dt>
                <dd className="tabular">{fmtDate(p.date)}</dd>
              </div>
              <div className={s.specRow}>
                <dt>Primary domain</dt>
                <dd>{cat}</dd>
              </div>
              <div className={s.specRow}>
                <dt>Availability</dt>
                <dd>{distributionSummary(p)}</dd>
              </div>
              {p.vis !== "Private" && (
                <div className={s.specRow}>
                  <dt>Source</dt>
                  <dd>{p.vis === "Public" ? "Public repository" : sl}</dd>
                </div>
              )}
            </dl>
            <div className={s.specStackWrap}>
              <div className={s.specStackLabel}>Stack</div>
              <div className={s.stack}>
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {media && (
          <section className={s.previewSection} aria-label="Product preview">
            <div
              className={`${s.previewFrame} ${
                media.frame === "mobile" ? s.previewMobile : ""
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={media.src} alt={media.alt} className={s.previewImg} />
            </div>
          </section>
        )}

        {p.highlights && p.highlights.length > 0 && (
          <section className={s.section}>
            <h2>Highlights</h2>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )}

        {p.screenshots && p.screenshots.length > 0 && (
          <section className={s.section}>
            <h2>Screenshots</h2>
            <div className={s.screenshots}>
              {p.screenshots.map((src) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt={`${p.name} screenshot`} loading="lazy" />
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className={s.related} aria-labelledby="related-heading">
            <div className={s.relHead}>
              <h2 id="related-heading" className={s.relHeading}>
                More in {cat}
              </h2>
              <Link href="/#projects" className={s.relAll}>
                View full archive
                <ArrowRight size={14} weight="bold" aria-hidden="true" />
              </Link>
            </div>
            <div className={s.relgrid}>
              {related.map((r) => {
                const rc = primaryCat(r);
                return (
                  <Link
                    key={r.slug}
                    href={`/projects/${r.slug}`}
                    className={s.relcard}
                    style={{ "--cat": COLORS[rc] } as React.CSSProperties}
                  >
                    <span className={s.relic} aria-hidden="true">
                      <ProjectIcon slug={r.slug} size={20} />
                    </span>
                    <span className={s.relname}>{r.name}</span>
                    <span className={s.reltag}>{r.tagline}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
