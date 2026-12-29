import type { ProjectRedesignSectionProps } from "../types/projectStage.types";
import PlanningComparison from "./PlanningComparison";
import ProjectSection from "./ProjectSection";
import { proseStrong, sectionProse } from "./projectStage.variants";

const ProjectRedesignSection: React.FC<ProjectRedesignSectionProps> = ({
  index,
  redesign,
}) => {
  return (
    <ProjectSection index={index} title={redesign.title}>
      <div className={sectionProse}>
        {redesign.paragraphs.map((paragraph) => (
          <p key={paragraph} className={proseStrong}>
            {paragraph}
          </p>
        ))}

        <PlanningComparison comparison={redesign.comparison} />
      </div>
    </ProjectSection>
  );
};

export default ProjectRedesignSection;
