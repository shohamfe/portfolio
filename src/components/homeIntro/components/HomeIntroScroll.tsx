"use client";

import { useRef } from "react";
import RulerScrollbar from "@/components/rulerScrollbar/RulerScrollbar";
import { useSmoothScrollProgress } from "@/hooks/smoothScroll.hooks";
import { TECH_SUMMARY } from "@/constants/tech";
import { HOME_SECTIONS, HOME_TECH_TITLE } from "@/content/home";
import HomeIntroSection from "./HomeIntroSection";
import {
  introContent,
  introRuler,
  introScroll,
  introScroller,
} from "./homeIntro.variants";

const HomeIntroScroll: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { progress, hasOverflow, scrollToPercent } = useSmoothScrollProgress(
    wrapperRef,
    contentRef,
  );

  return (
    <div id="home-intro-scroll" className={introScroll}>
      {hasOverflow && (
        <RulerScrollbar
          progress={progress}
          onSeek={scrollToPercent}
          controlsId="home-intro-scroller"
          className={introRuler}
        />
      )}

      <div id="home-intro-scroller" ref={wrapperRef} className={introScroller}>
        <div id="home-intro-content" ref={contentRef} className={introContent}>
          {HOME_SECTIONS.map((section) => (
            <HomeIntroSection
              key={section.id}
              id={section.id}
              title={section.title}
              paragraphs={section.paragraphs}
              link={section.link}
            />
          ))}

          <HomeIntroSection
            id="tech"
            title={HOME_TECH_TITLE}
            paragraphs={[TECH_SUMMARY]}
          />
        </div>
      </div>
    </div>
  );
};

export default HomeIntroScroll;
