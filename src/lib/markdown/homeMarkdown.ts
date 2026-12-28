import { CONTACT, LINKS, LOCATION, SITE } from "@/constants/site";
import { TECH_SUMMARY } from "@/constants/tech";
import { HOME_SECTIONS, HOME_TECH_TITLE } from "@/content/home";
import { buildMarkdownDocument } from "@/lib/markdown/documentFrame";
import {
  bulletList,
  definition,
  heading,
  joinBlocks,
  link,
} from "@/lib/markdown/markdownFormat";

const HOME_HREF = "/";
const CONTACT_HEADING = "Contact";

const paragraphSection = (
  title: string,
  paragraphs: readonly string[],
): string => joinBlocks([heading(2, title), ...paragraphs]);

const techSection = (): string =>
  joinBlocks([heading(2, HOME_TECH_TITLE), TECH_SUMMARY]);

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

export const buildHomeMarkdown = (): string =>
  buildMarkdownDocument({
    href: HOME_HREF,
    title: `${SITE.name} - ${SITE.role}`,
    lede: SITE.tagline,
    blocks: [
      ...HOME_SECTIONS.map((section) =>
        paragraphSection(section.title, section.paragraphs),
      ),
      techSection(),
      contactSection(),
    ],
  });
