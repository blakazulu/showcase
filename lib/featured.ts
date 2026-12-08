import { PROJECTS } from "./projects";
import type { Project } from "./types";

export interface ProjectMedia {
  src: string;
  alt: string;
  frame: "desktop" | "mobile" | "editorial";
}

// Verified, clean product screenshots currently stored in public/textures/.
// (nho-plan.jpg is intentionally excluded because it includes a cropped cookie banner.)
export const PROJECT_MEDIA: Record<string, ProjectMedia> = {
  findra: {
    src: "/textures/findra-screen.jpg",
    alt: "Findra Windows desktop search interface showing instant filename, photo, document, and audio results",
    frame: "desktop",
  },
  chathop: {
    src: "/textures/chathop-phone.jpg",
    alt: "ChatHop mobile interface for starting a WhatsApp conversation without saving a contact",
    frame: "mobile",
  },
  floatjet: {
    src: "/textures/floatjet-postcard.jpg",
    alt: "FloatJet remote work gear review site header",
    frame: "editorial",
  },
};

export interface FeaturedEntry {
  slug: string;
  project: Project;
  eyebrow: string;
  span: "wide" | "narrow";
  visual: "screenshot-desktop" | "screenshot-mobile" | "diagram-prism" | "diagram-mcp";
}

function getProject(slug: string): Project {
  const p = PROJECTS.find((item) => item.slug === slug);
  if (!p) throw new Error(`featured: unknown slug ${slug}`);
  return p;
}

export const FEATURED_WORK: FeaturedEntry[] = [
  {
    slug: "findra",
    project: getProject("findra"),
    eyebrow: "Windows Desktop · Local AI",
    span: "wide",
    visual: "screenshot-desktop",
  },
  {
    slug: "prism",
    project: getProject("prism"),
    eyebrow: "Native .NET 10 · SkiaSharp",
    span: "narrow",
    visual: "diagram-prism",
  },
  {
    slug: "chathop",
    project: getProject("chathop"),
    eyebrow: "Web & Android Utility",
    span: "narrow",
    visual: "screenshot-mobile",
  },
  {
    slug: "search-mcp",
    project: getProject("search-mcp"),
    eyebrow: "Developer Tool · Published on npm",
    span: "wide",
    visual: "diagram-mcp",
  },
];

export const PROFILE_LINKS = {
  github: "https://github.com/blakazulu",
  linkedin: "https://www.linkedin.com/in/liraz-amir",
  stackoverflow: "https://stackoverflow.com/users/5540292/liraz-shaka-amir",
} as const;
