"use client";

import ImageGalleryModal from "@/components/imageLightbox/ImageGalleryModal";
import { useImageGallery } from "@/components/imageLightbox/hooks/imageGallery.hooks";
import type { GalleryItem } from "@/components/imageLightbox/types/imageLightbox.types";
import { cn } from "@/lib/cn";
import { useMemo } from "react";
import ProjectDecisionCard from "./ProjectDecisionCard";
import ProjectEvidenceCard from "./ProjectEvidenceCard";
import ProjectHero from "./ProjectHero";
import ProjectPager from "./ProjectPager";
import ProjectProse from "./ProjectProse";
import ProjectRedesignSection from "./ProjectRedesignSection";
import ProjectSection from "./ProjectSection";
import ProjectWindow from "./ProjectWindow";
import {
  bodySurface,
  decisionList,
  evidenceColumn,
  evidenceGrid,
  evidenceIntro,
  sectionBleed,
  sectionInner,
  visualNote,
} from "./projectStage.variants";
import type { ProjectStageProps } from "../types/projectStage.types";

const ProjectContent: React.FC<ProjectStageProps> = ({
  project,
  detail,
  previousProject,
  nextProject,
}) => {
  const decisionsIndex = detail.redesign ? 5 : 4;
  const heroAlt = `${project.title} interface`;

  const galleryItems = useMemo<GalleryItem[]>(() => {
    const hero = detail.visual.image
      ? [{ src: detail.visual.image, alt: heroAlt, type: "image" as const }]
      : [];
    const evidence = detail.evidence.items.flatMap((item): GalleryItem[] => {
      if (item.video)
        return [{ src: item.video, alt: item.caption, type: "video" }];
      if (item.image)
        return [{ src: item.image, alt: item.caption, type: "image" }];
      return [];
    });

    return [...hero, ...evidence];
  }, [detail, heroAlt]);

  const gallery = useImageGallery(galleryItems);

  const heroGalleryIndex = detail.visual.image
    ? galleryItems.findIndex((item) => item.src === detail.visual.image)
    : undefined;

  return (
    <div id="project-content" className="flex w-full flex-col">
      <ProjectHero project={project} detail={detail} />

      <div id="project-body-surface" className={bodySurface}>
        <div className={cn(sectionBleed, "pt-5")}>
          <div className={sectionInner}>
            <ProjectWindow
              caption={detail.visual.caption}
              badge={detail.visual.badge}
              image={detail.visual.image}
              imageAlt={heroAlt}
              placeholder={detail.visual.placeholder}
              placeholderNote="Same image as the card on Selected Work"
              gallery={gallery}
              galleryIndex={heroGalleryIndex}
            />

            <p className={visualNote}>{detail.visual.note}</p>
          </div>
        </div>

        <ProjectProse index={1} section={detail.stakes} />
        <ProjectProse index={2} section={detail.role} />
        <ProjectProse index={3} section={detail.problem} />

        {detail.redesign && (
          <ProjectRedesignSection index={4} redesign={detail.redesign} />
        )}

        <ProjectSection index={decisionsIndex} title={detail.decisions.title}>
          <div className={decisionList}>
            {detail.decisions.items.map((decision) => (
              <ProjectDecisionCard key={decision.id} decision={decision} />
            ))}
          </div>
        </ProjectSection>

        <ProjectSection
          index={decisionsIndex + 1}
          title={detail.evidence.title}
        >
          <div className={evidenceColumn}>
            <p className={evidenceIntro}>{detail.evidence.intro}</p>

            <div className={evidenceGrid}>
              {detail.evidence.items.map((item) => (
                <ProjectEvidenceCard
                  key={item.id}
                  item={item}
                  gallery={gallery}
                  galleryIndex={
                    item.image || item.video
                      ? galleryItems.findIndex(
                          (g) => g.src === (item.image ?? item.video),
                        )
                      : undefined
                  }
                />
              ))}
            </div>
          </div>
        </ProjectSection>

        <ProjectProse index={decisionsIndex + 2} section={detail.outcome} />
        <ProjectProse
          index={decisionsIndex + 3}
          section={detail.whatIdChange}
        />

        <ProjectPager
          previousProject={previousProject}
          nextProject={nextProject}
        />
      </div>

      <ImageGalleryModal gallery={gallery} />
    </div>
  );
};

export default ProjectContent;
