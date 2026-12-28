import { SITE } from "@/constants/site";

/** Copy for the Home page. Kept out of the components so the text can be
 *  edited without touching JSX. */
export const HOME_WORK_TITLE = "Selected Work";

export const HOME_TECH_TITLE = "Tech I Work With";

export interface HomeSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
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
  },
];
