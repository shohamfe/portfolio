import { describe, expect, it } from "vitest";
import { CASE_STUDY_PAGES } from "@/constants/caseStudyPages";
import { CONTACT } from "@/constants/site";
import { RESUME_SECTIONS } from "@/content/resume";
import { buildLlmsFullTxt } from "@/lib/llmsFullTxt";

describe("buildLlmsFullTxt", () => {
  const fullText = buildLlmsFullTxt();

  it("carries every case study in full", () => {
    CASE_STUDY_PAGES.forEach((page) => {
      expect(fullText).toContain(`# ${page.label}`);
    });
    expect(fullText.match(/^## Decisions$/gm)).toHaveLength(
      CASE_STUDY_PAGES.length,
    );
  });

  it("carries the resume bullets and how to get in touch", () => {
    const bullets = RESUME_SECTIONS.flatMap(({ entries }) =>
      entries.flatMap((entry) => entry.bullets),
    );

    bullets.forEach((bullet) => expect(fullText).toContain(bullet));
    expect(fullText).toContain(CONTACT.email);
  });

  it("leaves out the navigation footer of the single pages", () => {
    expect(fullText).not.toContain("## Elsewhere on this site");
    expect(fullText).not.toContain("## Machine-readable sources");
  });
});
