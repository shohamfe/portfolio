import { SITE } from "@/constants/site";

/** Copy for the Home page. Kept out of the components so the text can be
 *  edited without touching JSX. */
export const HOME_WORK_TITLE = "Selected Work";

export const HOME_TECH_TITLE = "Tech I Work With";

export interface HomeSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
  link?: { label: string; href: string };
}

export const HOME_SECTIONS: readonly HomeSection[] = [
  {
    id: "how-i-work",
    title: "How I Work",
    paragraphs: [
      "The spec was a 36-column table: endless sideways scrolling, and the same number typed again for every month.",
      "I proposed a Gantt view instead. Enter the value once, mark the period, see everything together. It shipped with zero backend changes.",
    ],
  },
  {
    id: "about",
    title: "About",
    paragraphs: [
      SITE.description,
      "Front-end lead on a mission-critical IDF platform.",
      "Builds developer tools and AI agent integrations (Claude Code, MCP, Agentic Workflows).",
    ],
    link: { label: "More about me", href: "/about" },
  },
];

export const PROJECT_BOARD_TUTORIAL = {
  label: "Drag me around",
  ariaText:
    "Project folders can be dragged with a mouse or touch. Each one links to its case study.",
} as const;

export const TUTORIAL_STAGE_1 = {
  label: "Drag me around",
  ariaText:
    "Tutorial: the React folder can be dragged with a mouse, touch, or arrow keys.",
} as const;

export const TUTORIAL_STAGE_2 = {
  label: "The whole canvas drags too",
  ariaText:
    "Tutorial: the canvas background can also be dragged to pan the view.",
} as const;
