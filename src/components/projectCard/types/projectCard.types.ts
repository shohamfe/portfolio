import type { CaseStudyLink, CaseStudyProject } from "@/content/caseStudy";

export interface ProjectCardProps {
  project: CaseStudyProject;
  priority?: boolean;
  /** "wide" puts the screenshot beside the text, for the leading project. */
  layout?: "stacked" | "wide";
}

export interface ProjectLinksProps {
  project: CaseStudyProject;
}

export interface ProjectLinkChipProps {
  project: CaseStudyProject;
  link: CaseStudyLink;
}
