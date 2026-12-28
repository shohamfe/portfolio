import { getMonthValues } from "../helpers/projectStage.helpers";
import type { MonthTableProps } from "../types/projectStage.types";
import {
  comparisonItem,
  comparisonRow,
  monthCell,
  monthCells,
  monthTable,
} from "./projectStage.variants";

const MonthTable: React.FC<MonthTableProps> = ({ rows, totalMonths }) => {
  return (
    <div className={monthTable}>
      {rows.map((row) => (
        <div key={row.item} className={comparisonRow}>
          <span className={comparisonItem}>{row.item}</span>

          <div className={monthCells}>
            {getMonthValues(row, totalMonths).map((monthValue, monthIndex) => (
              <span key={monthIndex} className={monthCell}>
                {monthValue}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default MonthTable;
