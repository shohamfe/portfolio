import type { RefObject } from "react";
import type { CaseStudyProject } from "@/content/caseStudy";

export interface ProjectBoardProps {
  className?: string;
}

export interface ProjectFolderProps {
  project: CaseStudyProject;
  boundaryRef: RefObject<HTMLElement | null>;
  /** Exposes this folder to the first-visit hint. */
  folderRef?: RefObject<HTMLLIElement | null>;
  onDragged: () => void;
}
