import { PLANNING_ENTRIES_LABEL } from "@/content/projectDetail";
import {
  comparisonEntries,
  comparisonHeader,
  comparisonPanel,
  comparisonTitle,
} from "./projectStage.variants";
import type { PlanningPanelProps } from "../types/projectStage.types";

const PlanningPanel: React.FC<PlanningPanelProps> = ({
  title,
  entryCount,
  children,
}) => {
  return (
    <div className={comparisonPanel}>
      <div className={comparisonHeader}>
        <p className={comparisonTitle}>{title}</p>
        <p className={comparisonEntries}>
          {entryCount} {PLANNING_ENTRIES_LABEL}
        </p>
      </div>

      <div aria-hidden>{children}</div>
    </div>
  );
};

export default PlanningPanel;
