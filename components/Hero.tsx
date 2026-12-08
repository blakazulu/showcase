import { ArrowDown, ArrowRight, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PROJECTS } from "@/lib/projects";
import { getStats } from "@/lib/helpers";
import { PROFILE_LINKS } from "@/lib/featured";
import HeroStage from "./HeroStage";
import s from "./Hero.module.css";

const stats = getStats(PROJECTS);

export default function Hero() {
  return (
    <header className={s.hero}>
      <div className={s.gridBg} aria-hidden="true" />
      <div className="wrap">
        <div className={s.top}>
          <div className={s.eyebrow}>
            <span className={s.dot} aria-hidden="true" />
            <span>Liraz Amir · Senior Front-End &amp; Full-Stack Engineer</span>
          </div>

          <h1 className={s.title}>I build and ship real products.</h1>

          <p className={s.lede}>
            7+ years engineering production web and .NET systems at{" "}
            <strong>MyPart</strong> and <strong>Gimmonix</strong>, alongside{" "}
            {stats.shipped} shipped products across native Windows software, local AI
            tools, mobile apps, and web platforms.
          </p>

          <div className={s.actions}>
            <a href="#projects" className={s.primary}>
              <span>Explore all {stats.shipped} projects</span>
              <span className={s.primaryCircle} aria-hidden="true">
                <ArrowDown size={14} weight="bold" />
              </span>
            </a>

            <a href="#work" className={s.secondary}>
              <span>Selected work</span>
              <span className={s.secondaryCircle} aria-hidden="true">
                <ArrowRight size={14} weight="bold" />
              </span>
            </a>

            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={s.tertiary}
            >
              LinkedIn
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>

            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.tertiary}
            >
              GitHub
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <HeroStage />

        <dl className={s.metrics} aria-label="Career and portfolio summary">
          <div className={s.metric}>
            <dd className={`${s.num} tabular`}>7+ yrs</dd>
            <dt className={s.label}>Production experience</dt>
          </div>
          <div className={s.metric}>
            <dd className={`${s.num} tabular`}>{stats.shipped}</dd>
            <dt className={s.label}>Shipped products</dt>
          </div>
          <div className={s.metric}>
            <dd className={`${s.num} tabular`}>{stats.live}</dd>
            <dt className={s.label}>Live deployments</dt>
          </div>
          <div className={s.metric}>
            <dd className={`${s.num} tabular`}>{stats.domains}</dd>
            <dt className={s.label}>Product domains</dt>
          </div>
        </dl>
      </div>
    </header>
  );
}
