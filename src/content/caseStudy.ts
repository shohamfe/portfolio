/** Copy for the Case Study page. Kept out of the components so the text can
 *  be edited without touching JSX. */

export type CaseStudyAccent = "blue" | "green" | "pink" | "purple" | "yellow";

/** A tag on a project, clickable when it has an `href`. */
export interface CaseStudyLink {
  label: "Live Demo" | "Source Code" | "Archived" | "In Production" | "Shipped";
  href?: string;
  /** Read out to screen readers when there is no `href`. */
  unavailableReason?: string;
}

export interface CaseStudyProject {
  id: string;
  title: string;
  meta: string;
  blurb: string;
  role: string;
  tech: string[];
  image: string;
  accent: CaseStudyAccent;
  links: readonly CaseStudyLink[];
}

export interface CaseStudyThread {
  id: string;
  title: string;
  body: string;
  accent: CaseStudyAccent;
}

export const CASE_STUDY_INTRO = {
  title: "Selected Work",
  lines: ["Four systems, four domains: how each was built, and why."],
} as const;

export const CASE_STUDY_PROJECTS: readonly CaseStudyProject[] = [
  {
    id: "procurement-planning-system",
    title: "Procurement Planning System",
    meta: "IDF Teleprocessing Corps · via Inford-Team · 2024-2026",
    blurb:
      "Built from scratch to replace the legacy platform behind the Ground Forces' annual budget.",
    role: "Product Engineer",
    tech: ["React", "TypeScript", "TanStack Query", "SAP Gateway"],
    image: "/case-study/procurement-system/main.png",
    accent: "blue",
    links: [{ label: "In Production" }],
  },
  {
    id: "live-drone-patrol-console",
    title: "Live Drone Patrol Console",
    meta: "Nando · 2022-2023",
    blurb:
      "Put the responding guard and the command room on the same live picture, from anywhere in the world.",
    role: "Front-End Developer & UX/UI Designer",
    tech: ["React", "Leaflet"],
    image: "/case-study/drone/main.png",
    accent: "green",
    links: [{ label: "Shipped" }],
  },
  {
    id: "octseven",
    title: "OctSeven",
    meta: "October 7th Memorial Platform · Volunteer · 2023-2026",
    blurb:
      "A public platform where families built memorial pages for the people they lost. Development started two weeks after October 7th.",
    role: "Front-End Developer",
    tech: ["Next.js", "Redux", "MUI"],
    image: "/case-study/octseven/main.png",
    accent: "pink",
    links: [
      {
        label: "Archived",
        unavailableReason: "the site was retired and its pages moved",
      },
    ],
  },
  {
    id: "aura-cloud",
    title: "Aura Cloud",
    meta: "AWS Resource Monitoring · Academic Project · 2025-2026",
    blurb:
      "Resolves who can actually do what across AWS, and flags where identity and policy disagree.",
    role: "Full-Stack Developer",
    tech: ["React", "Node.js", "AWS", "MCP"],
    image: "/case-study/aura-cloud/main.png",
    accent: "purple",
    links: [
      { label: "Live Demo", href: "https://aura-cloud.shoham-fe.dev/" },
      {
        label: "Source Code",
        href: "https://github.com/giladyavneh/AuraCloud",
      },
    ],
  },
];

export const COMMON_THREAD_INTRO = {
  title: "The Common Thread",
  body: "Different domains, same way of working.",
} as const;

export const CASE_STUDY_THREADS: readonly CaseStudyThread[] = [
  {
    id: "figma-to-production",
    title: "Figma to production",
    body: "I design in Figma and build in the codebase. Intent survives the trip to production instead of getting lost in the handoff.",
    accent: "yellow",
  },
  {
    id: "data-is-the-hard-part",
    title: "Data is the hard part",
    body: "Thousands of procurement line items, live drone telemetry, AWS topology. State, caching and performance are where the work is.",
    accent: "blue",
  },
  {
    id: "ai-assisted-engineering",
    title: "AI-assisted engineering",
    body: "Claude Code, MCP and agentic workflows - from the Aura Cloud MCP layer to this site itself.",
    accent: "green",
  },
];
