/** Copy for the Resume page. Kept out of the components so the text can be
 *  edited without touching JSX. */

export type CardColor = "blue" | "purple" | "pink" | "yellow" | "green";

export interface ResumeEntry {
  id: string;
  /** Left gutter year. Omitted for entries that share the year above them. */
  year?: string;
  title: string;
  subtitle?: string;
  /** Renders the subtitle as a typing/deleting cycle through these words
   *  instead of the static `subtitle` string. Takes priority when present. */
  subtitleWords?: readonly string[];
  /** Rendered as a link when href is present. */
  href?: string;
  bullets: string[];
}

export interface ResumeSection {
  id: string;
  title: string;
  entries: ResumeEntry[];
}

/** Sticky notes scattered down the right-hand side. Placement is decorative,
 *  not tied to the entry each one happens to sit beside. */
export interface ResumeCard {
  id: string;
  chip: string;
  color: CardColor;
  title: string;
  body: string;
}

export const RESUME_SECTIONS: readonly ResumeSection[] = [
  {
    id: "experience",
    title: "Professional Experience",
    entries: [
      {
        id: "teleprocessing",
        year: "2024",
        title: "Product Engineer",
        subtitle: "IDF Teleprocessing Corps (via Inford Team)",
        bullets: [
          "Owned front-end development (React, TypeScript) of a mission-critical IDF system end to end, partnering with PMs and users to take complex features from product discovery through production and post-release iteration.",
          "Architected a multi-source data visualization dashboard of reusable widgets that each fetch, cache, and parse their data (TanStack Query), enabling isolated loading and error states.",
          "Engineered high-scale data tables (tens of thousands of rows via list virtualization and server-side pagination) alongside dynamic, JSON schema-driven forms (React Hook Form) for complex procurement logic.",
          "Collaborated with PMs and backend engineers on schema design. Proposed and shipped a Gantt view replacing a 36-column table spec, solving user pain points with zero backend changes.",
        ],
      },
      {
        id: "nando-frontend",
        year: "2022 2023",
        title: "Front-End Developer & UX/UI Designer",
        subtitle: "Nando",
        bullets: [
          "Designed and engineered a Realtime events React app giving field guards real-time awareness from patrol drones: live video, telemetry (velocity, battery), and drone position with a field-of-view polygon on a Leaflet map.",
          "Took the app from UX/UI design to production, connecting drone operators with responding field guards.",
        ],
      },
      {
        id: "nando-integration",
        year: "2020 2023",
        title: "Head of Integration & Training Manager",
        subtitle: "Nando",
        bullets: [
          "Led integration and testing of drones, software, and hardware, and designed autonomous flight paths.",
          "Trained and certified new command-room drone operators, bridging R&D and operations.",
        ],
      },
    ],
  },
  {
    id: "projects",
    title: "Volunteering and Projects",
    entries: [
      {
        id: "octseven",
        year: "2023",
        title: "OctSeven.com - October 7 Memorial Site",
        subtitle: "Volunteer Project",
        bullets: [
          "Core front-end developer from two weeks after October 7 through post-launch development of a public memorial site where families created and shared memorial pages for their loved ones.",
          "Developed the home page, main layout, and the user and memorial creation forms, writing the largest share of front-end code (React, Redux, MUI, Uppy, JWT, i18next, RTL and multilingual support).",
        ],
      },
      {
        id: "aura-cloud",
        year: "2025",
        title: "Aura Cloud - Cloud Resources Monitoring System",
        href: "https://github.com/giladyavneh/AuraCloud",
        subtitle: "Academic Project",
        bullets: [
          "Owned the MCP server, API server, product design and front end (React, TypeScript, Node.js) of a developer tool that surfaces AWS permission mismatches, in a team of three.",
          "Built an MCP server exposing system data as tools, enabling LLM-based AI agents to query it autonomously.",
          "Built the API server's guard rails: verdicts older than 60 seconds show as stale, and MongoDB transactions stop concurrent changes from leaving a company without a manager.",
        ],
      },
      {
        id: "service-year",
        year: "2016 2017",
        title: "Service Year (שנת שירות)",
        subtitle: "The Hebrew Scouts Movement in Israel",
        bullets: [],
      },
    ],
  },
  {
    id: "skills",
    title: "Skills & Languages",
    entries: [
      {
        id: "skills-front-end",
        title: "Front end",
        subtitle:
          "React, TypeScript, JavaScript, HTML, CSS, Next.js, TanStack Query, Redux, React Router, React Hook Form, Tailwind CSS, MUI, Leaflet, Vite, Vitest",
        bullets: [],
      },
      {
        id: "skills-back-end",
        title: "Back end & cloud",
        subtitle:
          "Node.js, REST APIs, microservices, MongoDB, Redis, MySQL, AWS, Docker, CI/CD",
        bullets: [],
      },
      {
        id: "skills-product",
        title: "Product & design",
        subtitle:
          "Product discovery, UX/UI design, design systems, Figma, Photoshop, Illustrator",
        bullets: [],
      },
      {
        id: "skills-ai",
        title: "AI & developer tools",
        subtitle: "Claude Code, MCP, AI agents, agentic workflows, Git",
        bullets: [],
      },
      {
        id: "languages",
        title: "Languages",
        subtitle: "Hebrew (native), English (fluent)",
        bullets: [],
      },
    ],
  },
  {
    id: "education",
    title: "Education & Military Service",
    entries: [
      {
        id: "bsc",
        year: "2026",
        title: "B.Sc. Computer Science",
        subtitle: "The Academic College of Tel Aviv-Yaffo",
        bullets: [],
      },
      {
        id: "drone-commander",
        year: "2017 2020",
        title: "Drone Team Commander",
        subtitle: "Combat Intelligence Corps (869)",
        bullets: [
          "Commanded a drone team for visual intelligence collection.",
          "Awarded a certificate for operational success.",
        ],
      },
    ],
  },
  {
    id: "reserved",
    title: "Reserved",
    entries: [
      {
        id: "next",
        year: "2026",
        title: "Present",
        // Last 2 are placeholders - swap for whatever reads best.
        subtitleWords: [
          "Reserved",
          "Your Company's name",
          "This Company",
          "Insert Company Here",
          "TBD, Inc.",
        ],
        bullets: [],
      },
    ],
  },
];

export const RESUME_CARDS: readonly ResumeCard[] = [
  {
    id: "impact",
    chip: "Impact",
    color: "blue",
    title: "36 columns, one Gantt",
    body: "Planners type a value once and mark its months, instead of repeating it in every column.",
  },
  {
    id: "real-time",
    chip: "Real time",
    color: "pink",
    title: "One live picture",
    body: "Guards and command rooms act on the same drone video, map and telemetry.",
  },
  {
    id: "ai-tools",
    chip: "AI tools",
    color: "yellow",
    title: "AWS access, over MCP",
    body: "AI agents ask Aura Cloud who can do what, and get the same answer as the dashboard.",
  },
];

export const TUTORIAL_NOTES_STAGE_1 = {
  label: "Drag me around",
  ariaText:
    "Tutorial: the Impact note can be dragged with a mouse, touch, or arrow keys.",
} as const;
