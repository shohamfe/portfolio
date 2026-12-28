import Chip from "@/components/chip/Chip";
import { getProjectLinkIcon } from "../helpers/projectCard.helpers";
import type { ProjectLinkChipProps } from "../types/projectCard.types";
import { projectLinkAnchor } from "./projectCard.variants";

const ProjectLinkChip: React.FC<ProjectLinkChipProps> = ({ project }) => {
  const { accent, link, title } = project;

  if (!link) return null;

  const chip = (
    <Chip
      color={accent}
      variant="bordered"
      startContent={getProjectLinkIcon(link.label)}
    >
      {link.label}
    </Chip>
  );

  if (!link.href) {
    return (
      <span>
        {chip}
        <span className="sr-only">{link.unavailableReason}</span>
      </span>
    );
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${link.label} for ${title}`}
      className={projectLinkAnchor}
    >
      {chip}
    </a>
  );
};

export default ProjectLinkChip;
