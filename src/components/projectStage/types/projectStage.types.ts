import type { ImageGallery } from "@/components/imageLightbox/types/imageLightbox.types";
import type { CaseStudyProject } from "@/content/caseStudy";
import type {
  PlanningRow,
  ProjectDecision,
  ProjectDetail,
  ProjectEvidenceItem,
  ProjectGlance,
  ProjectProseSection,
  ProjectRedesign,
} from "@/content/projectDetail";

export interface ProjectStageProps {
  project: CaseStudyProject;
  detail: ProjectDetail;
  previousProject?: CaseStudyProject;
  nextProject?: CaseStudyProject;
}

export interface ProjectHeroProps {
  project: CaseStudyProject;
  detail: ProjectDetail;
}

export interface ProjectGlanceListProps {
  glance: ProjectGlance;
}

export interface ProjectRedesignSectionProps {
  index: number;
  redesign: ProjectRedesign;
}

export interface PlanningComparisonProps {
  comparison: ProjectRedesign["comparison"];
}

export interface PlanningPanelProps {
  title: string;
  entryCount: number;
  children: React.ReactNode;
}

export interface MonthTableProps {
  rows: readonly PlanningRow[];
  totalMonths: number;
}

export type GanttChartProps = MonthTableProps;

export interface ProjectSectionProps {
  index: number;
  title: string;
  children: React.ReactNode;
}

export interface ProjectProseProps {
  index: number;
  section: ProjectProseSection;
}

export interface ProjectCalloutProps {
  text: string;
}

export interface ProjectWindowProps {
  caption: string;
  badge: string;
  image?: string;
  imageAlt: string;
  placeholder: string;
  placeholderNote?: string;
  /** Omitted when `image` is, since there's nothing to open. */
  gallery?: ImageGallery;
  galleryIndex?: number;
}

export interface ProjectDecisionCardProps {
  decision: ProjectDecision;
}

export interface ProjectEvidenceCardProps {
  item: ProjectEvidenceItem;
  gallery?: ImageGallery;
  galleryIndex?: number;
}

export interface ProjectPagerProps {
  previousProject?: CaseStudyProject;
  nextProject?: CaseStudyProject;
}

export interface ProjectPlaceholderProps {
  label: string;
  note?: string;
}
