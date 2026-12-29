import { CASE_STUDY_ROUTE } from "@/components/projectStage/constants/projectStage.constants";
import type { CaseStudyLink } from "@/content/caseStudy";
import { PROJECT_DETAILS } from "@/content/projectDetail";
import { FaGithub } from "react-icons/fa6";
import {
  PiArchive,
  PiArrowSquareOut,
  PiCheckCircle,
  PiRocketLaunch,
} from "react-icons/pi";

const PROJECT_LINK_ICONS: Record<CaseStudyLink["label"], React.ReactNode> = {
  "Live Demo": <PiArrowSquareOut aria-hidden />,
  "Source Code": <FaGithub aria-hidden />,
  Archived: <PiArchive aria-hidden />,
  "In Production": <PiRocketLaunch aria-hidden />,
  Shipped: <PiCheckCircle aria-hidden />,
};

export const getProjectLinkIcon = (
  label: CaseStudyLink["label"],
): React.ReactNode => PROJECT_LINK_ICONS[label];

/** Only projects with a written case study link anywhere; the rest would 404. */
export const getProjectHref = (projectId: string): string | undefined =>
  projectId in PROJECT_DETAILS ? `${CASE_STUDY_ROUTE}/${projectId}` : undefined;
