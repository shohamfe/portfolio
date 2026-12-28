import type { GanttChartProps } from "../types/projectStage.types";
import {
  comparisonItem,
  comparisonRow,
  ganttBar,
  ganttChart,
  ganttTrack,
} from "./projectStage.variants";

const GanttChart: React.FC<GanttChartProps> = ({ rows, totalMonths }) => {
  return (
    <div className={ganttChart}>
      {rows.map((row) => (
        <div key={row.item} className={comparisonRow}>
          <span className={comparisonItem}>{row.item}</span>

          <div
            className={ganttTrack}
            style={{ gridTemplateColumns: `repeat(${totalMonths}, 1fr)` }}
          >
            <span
              className={ganttBar}
              style={{ gridColumn: `${row.startMonth} / ${row.endMonth + 1}` }}
            >
              {row.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GanttChart;
