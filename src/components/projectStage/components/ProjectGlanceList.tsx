import { PROJECT_GLANCE_LABELS } from "@/content/projectDetail";
import {
  glanceItem,
  glanceRoot,
  glanceValue,
  heroFactLabel,
} from "./projectStage.variants";
import type { ProjectGlanceListProps } from "../types/projectStage.types";

const ProjectGlanceList: React.FC<ProjectGlanceListProps> = ({ glance }) => {
  return (
    <dl className={glanceRoot}>
      {PROJECT_GLANCE_LABELS.map(({ key, label }) => (
        <div key={key} className={glanceItem}>
          <dt className={heroFactLabel}>{label}</dt>
          <dd className={glanceValue}>{glance[key]}</dd>
        </div>
      ))}
    </dl>
  );
};

export default ProjectGlanceList;
