import Link from "next/link";
import s from "./ProjectRow.module.css";
import ProjectIcon from "./ProjectIcon";
import type { Project } from "@/lib/types";
import { primaryCat, COLORS, fmtDate } from "@/lib/helpers";

function statusInfo(p: Project): [string, string] {
  if (p.vis === "Private") return ["private", "Private"];
  if (p.vis === "Fork") return ["fork", "Fork"];
  if (p.vis === "Standalone") return ["standalone", "Standalone"];
  return p.live ? ["live", "Live"] : ["public", "Open source"];
}

export default function ProjectRow({
  project: p,
  open = false,
}: {
  project: Project;
  open?: boolean;
}) {
  const cat = primaryCat(p);
  const [sc, sl] = statusInfo(p);
  const showStatus = p.vis !== "Private";

  return (
    <article
      className={s.row}
      style={{ "--cat": COLORS[cat] } as React.CSSProperties}
    >
      <details name="projects" open={open}>
        <summary className={s.summary}>
          <span className={s.iconBox} aria-hidden="true">
            <ProjectIcon slug={p.slug} size={18} />
          </span>

          <span className={s.main}>
            <span className={s.titleLine}>
              <span className={s.name}>{p.name}</span>
              {showStatus && (
                <span className={`${s.status} ${s[sc]}`}>
                  {sc === "live" && <span className={s.liveDot} aria-hidden="true" />}
                  {sl}
                </span>
              )}
            </span>
            <span className={s.pitch}>{p.short ?? p.tagline}</span>
          </span>

          <span className={s.cat}>{cat}</span>

          <span className={s.tech}>{p.tech.slice(0, 3).join(" · ")}</span>

          <span className={`${s.date} tabular`}>{fmtDate(p.date)}</span>

          <span className={s.chev} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M4.5 6L8 9.5L11.5 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </summary>

        <div className={s.panel}>
          <div className={s.panelCopy}>
            <p className={s.tagline}>{p.tagline}</p>
            <p className={s.desc}>{p.desc}</p>
            <div className={s.stack}>
              {p.tech.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

          <div className={s.links}>
            <Link className={s.open} href={`/projects/${p.slug}`}>
              Open details →
            </Link>
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer">
                Live site ↗
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
            )}
            {p.npm && (
              <a href={p.npm} target="_blank" rel="noopener noreferrer">
                npm ↗
              </a>
            )}
            {p.play && (
              <a href={p.play} target="_blank" rel="noopener noreferrer">
                Google Play ↗
              </a>
            )}
            {p.store && (
              <a href={p.store} target="_blank" rel="noopener noreferrer">
                Microsoft Store ↗
              </a>
            )}
          </div>
        </div>
      </details>
    </article>
  );
}
