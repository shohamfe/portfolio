import { describe, expect, it } from "vitest";
import { isOutsideContainedMedia } from "./imageLightbox.helpers";

const box = { width: 1000, height: 1000 };
const wideMedia = { width: 200, height: 100 };

describe("isOutsideContainedMedia", () => {
  it("treats the empty space above and below wide media as outside", () => {
    expect(isOutsideContainedMedia({ x: 500, y: 100 }, box, wideMedia)).toBe(
      true,
    );
    expect(isOutsideContainedMedia({ x: 500, y: 900 }, box, wideMedia)).toBe(
      true,
    );
  });

  it("treats a click on the media as inside", () => {
    expect(isOutsideContainedMedia({ x: 5, y: 500 }, box, wideMedia)).toBe(
      false,
    );
  });
});
