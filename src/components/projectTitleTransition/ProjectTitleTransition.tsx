import { ViewTransition } from "react";
import type { ProjectTitleTransitionProps } from "./types/projectTitleTransition.types";

/** Carries a project's title from the folder that was clicked to its case study heading, and back. */
const ProjectTitleTransition: React.FC<ProjectTitleTransitionProps> = ({
  projectId,
  children,
}) => {
  return (
    <ViewTransition
      name={`project-title-${projectId}`}
      share="project-title"
      default="none"
    >
      {children}
    </ViewTransition>
  );
};

export default ProjectTitleTransition;
