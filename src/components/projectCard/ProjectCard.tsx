import ProjectTitleTransition from "@/components/projectTitleTransition/ProjectTitleTransition";
import Image from "next/image";
import Link from "next/link";
import TechStack from "@/components/techStack/TechStack";
import { cn } from "@/lib/cn";
import {
  projectCardBlurb,
  projectCardBodyVariants,
  projectCardHeaderGroup,
  projectCardMeta,
  projectCardPreviewVariants,
  projectCardRole,
  projectCardRoleGroup,
  projectCardStretchedLink,
  projectCardTech,
  projectCardTitle,
  projectCardTitleRow,
  projectCardVariants,
} from "./components/projectCard.variants";
import ProjectLinks from "./components/ProjectLinks";
import { PROJECT_CARD_IMAGE_SIZES } from "./constants/projectCard.constants";
import { getProjectHref } from "./helpers/projectCard.helpers";
import type { ProjectCardProps } from "./types/projectCard.types";

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  priority = false,
  layout = "stacked",
}) => {
  const { title, meta, blurb, role, tech, image, accent } = project;

  const caseStudyHref = getProjectHref(project.id);

  return (
    <article className={projectCardVariants({ layout })}>
      <div
        className={cn(projectCardPreviewVariants({ color: accent, layout }))}
      >
        <Image
          src={image}
          alt={`${title} preview`}
          fill
          sizes={PROJECT_CARD_IMAGE_SIZES[layout]}
          priority={priority}
          className="object-cover"
        />
      </div>

      <div className={cn(projectCardBodyVariants({ layout }))}>
        <div className={projectCardHeaderGroup}>
          <div className={projectCardTitleRow}>
            <ProjectLinks project={project} />

            <ProjectTitleTransition projectId={project.id}>
              <p className={projectCardTitle}>{title}</p>
            </ProjectTitleTransition>
          </div>

          <p className={projectCardMeta}>{meta}</p>
        </div>

        <p className={projectCardBlurb}>{blurb}</p>

        <div className={projectCardRoleGroup}>
          <p className={projectCardRole}>{role}</p>

          <TechStack tech={tech} className={projectCardTech} />
        </div>
      </div>

      {caseStudyHref && (
        <Link
          href={caseStudyHref}
          aria-label={`${title} case study`}
          className={projectCardStretchedLink}
        />
      )}
    </article>
  );
};

export default ProjectCard;
