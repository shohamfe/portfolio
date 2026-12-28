import type { HomeIntroSectionProps } from "../types/homeIntro.types";
import {
  introHeading,
  introParagraph,
  introSection,
} from "./homeIntro.variants";

const HomeIntroSection: React.FC<HomeIntroSectionProps> = ({
  id,
  title,
  paragraphs,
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
    </section>
  );
};

export default HomeIntroSection;
