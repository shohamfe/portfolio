import Link from "next/link";
import { PiArrowLeft } from "react-icons/pi";
import ProjectLinkChip from "@/components/projectCard/components/ProjectLinkChip";
import TechStack from "@/components/techStack/TechStack";
import { cn } from "@/lib/cn";
import ProjectGlanceList from "./ProjectGlanceList";
import {
  heroBack,
  heroEyebrow,
  heroFactCode,
  heroFactDivider,
  heroFactGroup,
  heroFactLabel,
  heroFactSpacer,
  heroFactValue,
  heroFacts,
  heroHead,
  heroHook,
  heroMeta,
  heroRoot,
  heroTitle,
  sectionBleed,
  sectionInner,
} from "./projectStage.variants";
import { CASE_STUDY_ROUTE } from "../constants/projectStage.constants";
import type { ProjectHeroProps } from "../types/projectStage.types";

const ProjectHero: React.FC<ProjectHeroProps> = ({ project, detail }) => {
  return (
    <div className={heroRoot}>
      <div className={cn(sectionBleed, "pt-6 lg:pt-10")}>
        <div className={sectionInner}>
          <Link href={CASE_STUDY_ROUTE} className={heroBack}>
            <PiArrowLeft aria-hidden />
            {detail.backLabel}
          </Link>

          <div className={heroHead}>
            <span className={heroEyebrow}>{detail.eyebrow}</span>

            <h1 className={heroTitle}>{project.title}</h1>

            <p className={heroMeta}>{project.meta}</p>

            <p className={heroHook}>{project.blurb}</p>
          </div>

          <div className={heroFacts}>
            <div className={heroFactGroup}>
              <span className={heroFactLabel}>Role</span>
              <span className={heroFactValue}>{project.role}</span>
            </div>

            <div className={heroFactDivider} />

            <div className={heroFactGroup}>
              <span className={heroFactLabel}>Stack</span>
              <TechStack tech={project.tech} className={heroFactCode} />
            </div>

            <div className={heroFactSpacer} />

            <ProjectLinkChip project={project} />
          </div>

          <ProjectGlanceList glance={detail.glance} />
        </div>
      </div>
    </div>
  );
};

export default ProjectHero;
