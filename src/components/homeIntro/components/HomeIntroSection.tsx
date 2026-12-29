import Link from "next/link";
import type { HomeIntroSectionProps } from "../types/homeIntro.types";
import {
  introHeading,
  introLink,
  introParagraph,
  introSection,
} from "./homeIntro.variants";

const HomeIntroSection: React.FC<HomeIntroSectionProps> = ({
  id,
  title,
  paragraphs,
  link,
}) => {
  const headingId = `${id}-heading`;

  return (
    <section
      id={`home-${id}`}
      aria-labelledby={headingId}
      className={introSection}
    >
      <h2 id={headingId} className={introHeading}>
        {title}
      </h2>

      {paragraphs.map((paragraph) => (
        <p key={paragraph} className={introParagraph}>
          {paragraph}
        </p>
      ))}

      {link && (
        <Link href={link.href} className={introLink}>
          {link.label}
        </Link>
      )}
    </section>
  );
};

export default HomeIntroSection;
