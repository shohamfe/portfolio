import { describe, expect, it } from "vitest";
import { getMonthValues, getTotalMonthsCovered } from "./projectStage.helpers";

const ROW = { item: "Item", value: 5, startMonth: 2, endMonth: 3 };

describe("planning rows", () => {
  it("repeats the value in every covered month, both ends included", () => {
    expect(getMonthValues(ROW, 4)).toEqual([null, 5, 5, null]);
  });

  it("counts one typed value per covered month", () => {
    expect(getTotalMonthsCovered([ROW, ROW])).toBe(4);
  });
});
