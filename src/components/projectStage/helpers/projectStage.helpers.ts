import type { PlanningRow } from "@/content/projectDetail";

export const getTotalMonthsCovered = (rows: readonly PlanningRow[]): number =>
  rows.reduce(
    (monthTotal, row) => monthTotal + row.endMonth - row.startMonth + 1,
    0,
  );

/** One entry per month, null where the row has nothing planned. */
export const getMonthValues = (
  row: PlanningRow,
  totalMonths: number,
): (number | null)[] =>
  Array.from({ length: totalMonths }, (_, monthIndex) => {
    const month = monthIndex + 1;
    const isPlanned = month >= row.startMonth && month <= row.endMonth;

    return isPlanned ? row.value : null;
  });
