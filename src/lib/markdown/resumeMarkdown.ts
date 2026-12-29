import { CONTACT, CV_API_PATH, LINKS, LOCATION, SITE } from "@/constants/site";
import type { ResumeEntry, ResumeSection } from "@/content/resume";
import { RESUME_CARDS, RESUME_SECTIONS } from "@/content/resume";
import { buildMarkdownDocument } from "@/lib/markdown/documentFrame";
import {
  bulletList,
  definition,
  heading,
  joinBlocks,
  link,
} from "@/lib/markdown/markdownFormat";
import { RESUME_DESCRIPTION } from "@/lib/pageMetadata";

const RESUME_HREF = "/resume";
const CONTACT_HEADING = "Contact";
const CV_HEADING = "Download the CV";
const HIGHLIGHTS_HEADING = "Highlights";

/** A visual hook that an agent would read as a real employer. */
const PLACEHOLDER_SECTION_ID = "reserved";

/** The timeline stores a range as "2022 2023" so it wraps under itself. */
const yearRange = (year: string): string => year.replace(" ", "-");

const entryHeading = (entry: ResumeEntry): string => {
  const title = entry.href ? link(entry.title, entry.href) : entry.title;

  return heading(3, entry.year ? `${yearRange(entry.year)} - ${title}` : title);
};

const entryBlock = (entry: ResumeEntry): string => {
  return joinBlocks([
    entryHeading(entry),
    entry.subtitle ? `_${entry.subtitle}_` : null,
    entry.bullets.length > 0 ? bulletList(entry.bullets) : null,
  ]);
};

const sectionBlock = (section: ResumeSection): string =>
  joinBlocks([heading(2, section.title), ...section.entries.map(entryBlock)]);

const contactSection = (): string =>
  joinBlocks([
    heading(2, CONTACT_HEADING),
    bulletList([
      definition("Email", link(CONTACT.email, LINKS.email)),
      definition("Phone", link(CONTACT.phone, LINKS.phone)),
      definition("LinkedIn", link("shoham-fe", LINKS.linkedin)),
      definition("GitHub", link("ShohamFe", LINKS.github)),
      definition("Based in", `${LOCATION.locality}, ${LOCATION.country}`),
    ]),
  ]);

/** The CV is streamed through this site's own route rather than linked straight
 *  to Drive, which 403s on fetch(). */
const cvSection = (): string =>
  joinBlocks([
    heading(2, CV_HEADING),
    `${link("Download the CV as PDF", CV_API_PATH)} - served from this domain.`,
  ]);

const highlightsSection = (): string =>
  joinBlocks([
    heading(2, HIGHLIGHTS_HEADING),
    bulletList(
      RESUME_CARDS.map((card) =>
        definition(`${card.chip} - ${card.title}`, card.body),
      ),
    ),
  ]);

export const buildResumeMarkdown = (): string =>
  buildMarkdownDocument({
    href: RESUME_HREF,
    title: `Resume - ${SITE.name}, ${SITE.role}`,
    lede: SITE.tagline,
    blocks: [
      RESUME_DESCRIPTION,
      contactSection(),
      cvSection(),
      ...RESUME_SECTIONS.filter(
        (section) => section.id !== PLACEHOLDER_SECTION_ID,
      ).map(sectionBlock),
      highlightsSection(),
    ],
  });
