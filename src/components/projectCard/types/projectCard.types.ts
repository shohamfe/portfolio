import type { CaseStudyProject } from "@/content/caseStudy";

export interface ProjectCardProps {
  project: CaseStudyProject;
  priority?: boolean;
  /** "wide" puts the screenshot beside the text, for the leading project. */
  layout?: "stacked" | "wide";
}

export interface ProjectLinkChipProps {
  project: CaseStudyProject;
}
