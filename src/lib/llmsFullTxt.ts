import { CASE_STUDY_PAGES } from "@/constants/caseStudyPages";
import { withoutSiteFooter } from "@/lib/markdown/documentFrame";
import { asDocument } from "@/lib/markdown/markdownFormat";
import { buildPageMarkdown } from "@/lib/markdown/pageMarkdown";
import { buildProjectMarkdown } from "@/lib/markdown/projectMarkdown";

const DOCUMENT_SEPARATOR = "\n\n---\n\n";

/** The whole portfolio in one fetch, for agents that open a single URL. */
export const buildLlmsFullTxt = (): string => {
  const documents = [
    buildPageMarkdown("/"),
    buildPageMarkdown("/resume"),
    ...CASE_STUDY_PAGES.map((page) => buildProjectMarkdown(page.slug) ?? ""),
    buildPageMarkdown("/about"),
  ];

  return asDocument([
    documents.map(withoutSiteFooter).join(DOCUMENT_SEPARATOR),
  ]);
};
