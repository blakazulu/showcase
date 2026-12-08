import {
  Briefcase,
  Cpu,
  Desktop,
  GraduationCap,
  Layout,
  RocketLaunch,
} from "@phosphor-icons/react/dist/ssr";
import SpotlightCard from "./SpotlightCard";
import s from "./Capabilities.module.css";

const EXPERIENCE = [
  {
    company: "MyPart",
    role: "Senior Front-End Developer",
    period: "May 2021 — Present",
    highlights: [
      "Built new product features and maintained mission-critical web applications, mobile apps, and landing pages.",
      "Partnered with back-end engineers to redesign frontend architecture for stronger usability and maintainability.",
      "Led system migration from AngularJS to Angular 13 across production codebases.",
    ],
  },
  {
    company: "Gimmonix",
    role: "Full-Stack Developer",
    period: "Aug 2018 — May 2021",
    highlights: [
      "Engineered and maintained production travel-tech platforms across .NET back-end services and Angular front-end.",
      "Collaborated on the innovation team to rapidly design and ship proofs of concept for new enterprise customers.",
    ],
  },
] as const;

const PILLARS = [
  {
    index: "01",
    title: "Frontend & Product UI",
    icon: Layout,
    summary:
      "Responsive web applications, installable PWAs, WCAG 2.2 accessibility, and bilingual Hebrew RTL interfaces built with Next.js, React, TypeScript, and Angular.",
    tags: ["Next.js", "React", "TypeScript", "Angular", "PWA", "RTL"],
  },
  {
    index: "02",
    title: "Native Desktop & Mobile",
    icon: Desktop,
    summary:
      "GPU-rendered Windows utilities, NTFS indexing, Windows ETW tracing, and cross-platform distribution across Microsoft Store and Google Play.",
    tags: ["C#", ".NET 10", "Avalonia", "SkiaSharp", "Android"],
  },
  {
    index: "03",
    title: "Applied & Local AI",
    icon: Cpu,
    summary:
      "On-device semantic search with LanceDB, BGE embeddings, and DirectML GPU acceleration, plus Gemini workflows and published npm MCP servers.",
    tags: ["MCP SDK", "LanceDB", "Local AI", "Google Gemini", "DirectML"],
  },
  {
    index: "04",
    title: "End-to-End Ownership",
    icon: RocketLaunch,
    summary:
      "From interface architecture and data modeling to serverless backends, Google Cloud / Firebase infrastructure, and production operations.",
    tags: ["Google Cloud", "Firebase", "Serverless", "Static Edge", "CI/CD"],
  },
] as const;

const STACK_TOKENS = [
  "Next.js",
  "TypeScript",
  "React",
  ".NET 10",
  "C#",
  "Avalonia",
  "SkiaSharp",
  "LanceDB",
  "MCP SDK",
  "Google Gemini",
  "DirectML GPU",
  "Angular",
  "Firebase",
  "Google Cloud",
  "PWA",
  "Android",
  "Chrome MV3",
  "Astro 5",
  "Luau",
];

export default function Capabilities() {
  return (
    <section className={s.section} id="capabilities" aria-labelledby="cap-heading">
      <div className="wrap">
        <div className={s.head}>
          <div>
            <p className={s.kicker}>02 / Experience &amp; Capabilities</p>
            <h2 id="cap-heading" className={s.heading}>
              Industry track record &amp; technical depth
            </h2>
          </div>
          <p className={s.sub}>
            Over seven years of commercial engineering across front-end architecture
            and .NET full-stack systems, backed by 21 shipped products.
          </p>
        </div>

        <div className={s.expGrid}>
          {EXPERIENCE.map((job) => (
            <SpotlightCard key={job.company} innerClassName={s.expCard}>
              <div className={s.expTop}>
                <div className={s.expTitleWrap}>
                  <span className={s.expIcon} aria-hidden="true">
                    <Briefcase size={18} weight="duotone" />
                  </span>
                  <div>
                    <h3 className={s.expRole}>{job.role}</h3>
                    <p className={s.expCompany}>{job.company}</p>
                  </div>
                </div>
                <span className={`${s.expPeriod} tabular`}>{job.period}</span>
              </div>
              <ul className={s.expBullets}>
                {job.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        <div className={s.eduBar}>
          <span className={s.eduIcon} aria-hidden="true">
            <GraduationCap size={17} weight="duotone" />
          </span>
          <span className={s.eduLabel}>Education:</span>
          <span className={s.eduVal}>Mobile Development · Ness College</span>
        </div>

        <div className={s.grid}>
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <SpotlightCard key={item.index} innerClassName={s.cell}>
                <div className={s.cellTop}>
                  <span className={`${s.idx} tabular`}>{item.index}</span>
                  <span className={s.iconWrap} aria-hidden="true">
                    <Icon size={20} weight="duotone" />
                  </span>
                </div>
                <h3 className={s.cellTitle}>{item.title}</h3>
                <p className={s.cellSummary}>{item.summary}</p>
                <div className={s.tags}>
                  {item.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        <div className={s.ribbon} aria-label="Production technology stack">
          <div className={s.track}>
            {[...STACK_TOKENS, ...STACK_TOKENS].map((token, idx) => (
              <span key={`${token}-${idx}`} className={s.token}>
                {token}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
