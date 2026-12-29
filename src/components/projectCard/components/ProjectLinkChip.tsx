import Chip from "@/components/chip/Chip";
import { getProjectLinkIcon } from "../helpers/projectCard.helpers";
import type { ProjectLinkChipProps } from "../types/projectCard.types";
import { projectLinkAnchor } from "./projectCard.variants";

const ProjectLinkChip: React.FC<ProjectLinkChipProps> = ({ project, link }) => {
  const { accent, title } = project;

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
        {link.unavailableReason && (
          <span className="sr-only">{link.unavailableReason}</span>
        )}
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
