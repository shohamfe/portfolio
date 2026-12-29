"use client";

import BottomSheet from "@/components/bottomSheet/BottomSheet";
import { sectionUnderline } from "@/components/bottomSheet/components/bottomSheet.variants";
import { useSheetDrag } from "@/components/bottomSheet/hooks/bottomSheet.hooks";
import HomeCanvas from "@/components/homeCanvas/HomeCanvas";
import MobileHero from "@/components/mobileHero/MobileHero";
import MobileNav from "@/components/mobileNav/MobileNav";
import { MOBILE_CANVAS_ORIGIN } from "@/constants/mobile";
import { CASE_STUDY_PROJECTS } from "@/content/caseStudy";
import { HOME_SECTIONS, HOME_WORK_TITLE } from "@/content/home";
import { motion } from "motion/react";
import Link from "next/link";
import {
  bioHeader,
  bioHeading,
  bioLink,
  bioParagraph,
  bioSection,
  bioSections,
  mobileRoot,
  mobileScroll,
  projectLinks,
} from "./components/mobileHome.variants";
import MobileProjectLink from "./components/MobileProjectLink";

const MobileHome: React.FC = () => {
  const sheet = useSheetDrag();

  return (
    <main id="home" className={mobileRoot}>
      <MobileHero />

      <motion.div
        id="mobile-home-scroll"
        className={mobileScroll}
        style={{ paddingBottom: sheet.coverage }}
      >
        <div id="bio-sections-container" tabIndex={0} className={bioSections}>
          <section
            id="mobile-home-work"
            aria-labelledby="mobile-work-heading"
            className={bioSection}
          >
            <div className={bioHeader}>
              <h2 id="mobile-work-heading" className={bioHeading}>
                {HOME_WORK_TITLE}
              </h2>

              <span aria-hidden className={sectionUnderline} />
            </div>

            <div className={projectLinks}>
              {CASE_STUDY_PROJECTS.map((project) => (
                <MobileProjectLink key={project.id} project={project} />
              ))}
            </div>
          </section>

          {HOME_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={`mobile-home-${section.id}`}
              aria-labelledby={`mobile-${section.id}-heading`}
              className={bioSection}
            >
              <div className={bioHeader}>
                <h2 id={`mobile-${section.id}-heading`} className={bioHeading}>
                  {section.title}
                </h2>

                <span aria-hidden className={sectionUnderline} />
              </div>

              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={bioParagraph}>
                  {paragraph}
                </p>
              ))}

              {section.link && (
                <Link href={section.link.href} className={bioLink}>
                  {section.link.label}
                </Link>
              )}
            </section>
          ))}
        </div>
      </motion.div>

      <BottomSheet sheet={sheet} title="Tech Stack">
        <HomeCanvas
          panOrigin={MOBILE_CANVAS_ORIGIN}
          tutorialEnabled={sheet.isExpanded}
        />
      </BottomSheet>

      <MobileNav />
    </main>
  );
};

export default MobileHome;
