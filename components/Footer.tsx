import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { PROJECTS } from "@/lib/projects";
import { PROFILE_LINKS } from "@/lib/featured";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className="wrap">
        <div className={s.top}>
          <div className={s.lead}>
            <p className={s.name}>Liraz Amir</p>
            <p className={s.note}>
              Designing, engineering, and shipping software end to end. Open to
              senior engineering roles and product collaborations.
            </p>
          </div>

          <div className={s.social}>
            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
            >
              GitHub
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
            >
              LinkedIn
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={PROFILE_LINKS.stackoverflow}
              target="_blank"
              rel="noopener noreferrer"
              className={s.link}
            >
              Stack Overflow
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={s.bottom}>
          <p className={s.disc}>
            Every description is grounded in each project&apos;s live deployment or
            README. Private repositories remain live in production with source
            closed; forks and standalone builds are labeled clearly.
          </p>
          <p className={`${s.meta} tabular`}>
            {PROJECTS.length} shipped projects · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
