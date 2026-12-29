import { getTotalMonthsCovered } from "../helpers/projectStage.helpers";
import type { PlanningComparisonProps } from "../types/projectStage.types";
import GanttChart from "./GanttChart";
import MonthTable from "./MonthTable";
import PlanningPanel from "./PlanningPanel";
import { comparisonRoot, visualNote } from "./projectStage.variants";

const PlanningComparison: React.FC<PlanningComparisonProps> = ({
  comparison,
}) => {
  const { beforeTitle, afterTitle, note, rows, totalMonths } = comparison;

  return (
    <figure className={comparisonRoot}>
      <PlanningPanel
        title={beforeTitle}
        entryCount={getTotalMonthsCovered(rows)}
      >
        <MonthTable rows={rows} totalMonths={totalMonths} />
      </PlanningPanel>

      <PlanningPanel title={afterTitle} entryCount={rows.length}>
        <GanttChart rows={rows} totalMonths={totalMonths} />
      </PlanningPanel>

      <figcaption className={visualNote}>{note}</figcaption>
    </figure>
  );
};

export default PlanningComparison;
