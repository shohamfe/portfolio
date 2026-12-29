import type { ProjectLinksProps } from "../types/projectCard.types";
import { projectLinks } from "./projectCard.variants";
import ProjectLinkChip from "./ProjectLinkChip";

const ProjectLinks: React.FC<ProjectLinksProps> = ({ project }) => {
  return (
    <div className={projectLinks}>
      {project.links.map((link) => (
        <ProjectLinkChip key={link.label} project={project} link={link} />
      ))}
    </div>
  );
};

export default ProjectLinks;
