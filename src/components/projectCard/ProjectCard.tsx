import Image from "next/image";
import Link from "next/link";
import MagicCard from "@/components/magicCard/MagicCard";
import Magnetic from "@/components/magnetic/Magnetic";
import TechStack from "@/components/techStack/TechStack";
import {
  projectCardBlurb,
  projectCardBody,
  projectCardHeaderGroup,
  projectCardImageVariants,
  projectCardImageSlot,
  projectCardMeta,
  projectCardRole,
  projectCardRoleGroup,
  projectCardStretchedLink,
  projectCardTech,
  projectCardTitle,
  projectCardTitleRow,
  projectCardVariants,
} from "./components/projectCard.variants";
import ProjectLinkChip from "./components/ProjectLinkChip";
import {
  PROJECT_CARD_GLOW_COLORS,
  PROJECT_CARD_IMAGE_SIZES,
} from "./constants/projectCard.constants";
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
    <MagicCard
      glowColor={PROJECT_CARD_GLOW_COLORS[accent]}
      className={projectCardVariants({ color: accent, layout })}
      gradientSize={620}
    >
      <div className={projectCardImageSlot}>
        <Image
          src={image}
          alt={`${title} preview`}
          fill
          sizes={PROJECT_CARD_IMAGE_SIZES[layout]}
          priority={priority}
          className={projectCardImageVariants({ layout })}
        />
      </div>

      <Magnetic actionArea="global" range={240} intensity={0.25}>
        <div className={projectCardBody}>
          <div className={projectCardHeaderGroup}>
            <div className={projectCardTitleRow}>
              <p className={projectCardTitle}>{title}</p>

              <ProjectLinkChip project={project} />
            </div>

            <p className={projectCardMeta}>{meta}</p>
          </div>

          <p className={projectCardBlurb}>{blurb}</p>

          <div className={projectCardRoleGroup}>
            <p className={projectCardRole}>{role}</p>

            <TechStack tech={tech} className={projectCardTech} />
          </div>
        </div>
      </Magnetic>

      {caseStudyHref && (
        <Link
          href={caseStudyHref}
          aria-label={`${title} case study`}
          className={projectCardStretchedLink}
        />
      )}
    </MagicCard>
  );
};

export default ProjectCard;
