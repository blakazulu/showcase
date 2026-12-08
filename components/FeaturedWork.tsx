import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { FEATURED_WORK, PROJECT_MEDIA } from "@/lib/featured";
import type { FeaturedEntry } from "@/lib/featured";
import SpotlightCard from "./SpotlightCard";
import s from "./FeaturedWork.module.css";

function VisualPreview({ entry }: { entry: FeaturedEntry }) {
  if (entry.visual === "screenshot-desktop") {
    const media = PROJECT_MEDIA[entry.slug];
    return (
      <div className={s.stageDesktop}>
        <div className={s.windowBar} aria-hidden="true">
          <span className={s.winDot} />
          <span className={s.winDot} />
          <span className={s.winDot} />
          <span className={s.winTitle}>Findra — Local NTFS &amp; AI Search</span>
        </div>
        <div className={s.imgCrop}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.src} alt={media.alt} className={s.img} loading="eager" />
        </div>
      </div>
    );
  }

  if (entry.visual === "screenshot-mobile") {
    const media = PROJECT_MEDIA[entry.slug];
    return (
      <div className={s.stageMobile}>
        <div className={s.phoneFrame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={media.src} alt={media.alt} className={s.phoneImg} loading="eager" />
        </div>
      </div>
    );
  }

  if (entry.visual === "diagram-prism") {
    return (
      <div className={s.stageSchematic} aria-hidden="true">
        <div className={s.prismPanel}>
          <div className={s.prismTop}>
            <span className={s.prismTag}>LIAN LI 8.8&quot; · 1920×480</span>
            <span className={s.prismEngine}>SkiaSharp GPU</span>
          </div>
          <div className={s.prismReadouts}>
            <div className={s.readout}>
              <span className={s.rLabel}>TELEMETRY</span>
              <span className={s.rVal}>LibreHardwareMonitor</span>
              <span className={s.rBar}>
                <i style={{ width: "68%" }} />
              </span>
            </div>
            <div className={s.readout}>
              <span className={s.rLabel}>FRAME TRACING</span>
              <span className={s.rVal}>Windows ETW FPS</span>
              <span className={s.rBar}>
                <i style={{ width: "88%" }} />
              </span>
            </div>
          </div>
          <div className={s.prismFooter}>
            <span>Molten</span>
            <span>Circuit</span>
            <span>CRT</span>
            <span className={s.prismAccent}>JSON Themes</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={s.stageSchematic} aria-hidden="true">
      <div className={s.mcpFlow}>
        <div className={s.mcpNode}>
          <span className={s.mcpKicker}>CLIENT</span>
          <span className={s.mcpName}>Claude / Cursor / Windsurf</span>
        </div>
        <span className={s.mcpConnector} />
        <div className={`${s.mcpNode} ${s.mcpNodeAccent}`}>
          <span className={s.mcpKicker}>MCP SERVER</span>
          <span className={s.mcpName}>@liraz-sbz/search-mcp</span>
        </div>
        <span className={s.mcpConnector} />
        <div className={s.mcpNode}>
          <span className={s.mcpKicker}>LOCAL ENGINE</span>
          <span className={s.mcpName}>LanceDB · BGE · DirectML</span>
        </div>
      </div>
      <div className={s.mcpSpecs}>
        <span>58× fewer tokens than grep</span>
        <span>~400 ms local query</span>
        <span>Zero API keys</span>
      </div>
    </div>
  );
}

export default function FeaturedWork() {
  return (
    <section className={s.section} id="work" aria-labelledby="work-heading">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className={s.kicker}>01 / Selected work</p>
            <h2 id="work-heading" className={s.heading}>
              Flagship products
            </h2>
          </div>
          <p className={s.sub}>
            Four end-to-end builds spanning native desktop systems, local AI, mobile
            utilities, and developer infrastructure.
          </p>
        </div>

        <div className={s.grid}>
          {FEATURED_WORK.map((entry) => {
            const p = entry.project;
            return (
              <SpotlightCard
                key={p.slug}
                className={entry.span === "wide" ? s.wide : s.narrow}
                innerClassName={s.cardInner}
              >
                <Link href={`/projects/${p.slug}/`} className={s.visualLink} tabIndex={-1}>
                  <VisualPreview entry={entry} />
                </Link>

                <div className={s.body}>
                  <div className={s.metaRow}>
                    <span className={s.eyebrow}>{entry.eyebrow}</span>
                    {p.live && (
                      <span className={s.livePill}>
                        <span className={s.liveDot} aria-hidden="true" />
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className={s.cardTitle}>
                    <Link href={`/projects/${p.slug}/`}>{p.name}</Link>
                  </h3>

                  <p className={s.cardTagline}>{p.tagline}</p>
                  <p className={s.cardShort}>{p.short ?? p.desc}</p>

                  <ul className={s.techList} aria-label="Technologies">
                    {p.tech.slice(0, 4).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>

                  <div className={s.cardLinks}>
                    <Link href={`/projects/${p.slug}/`} className={s.caseStudy}>
                      <span>Read details</span>
                      <span className={s.csCircle} aria-hidden="true">
                        <ArrowRight size={13} weight="bold" />
                      </span>
                    </Link>

                    <div className={s.extGroup}>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noopener noreferrer">
                          Live
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>
                      )}
                      {p.github && (
                        <a href={p.github} target="_blank" rel="noopener noreferrer">
                          GitHub
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>
                      )}
                      {p.npm && (
                        <a href={p.npm} target="_blank" rel="noopener noreferrer">
                          npm
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>
                      )}
                      {p.play && (
                        <a href={p.play} target="_blank" rel="noopener noreferrer">
                          Google Play
                          <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
