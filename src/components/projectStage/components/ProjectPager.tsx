import Link from "next/link";
import { PiArrowLeft, PiArrowRight } from "react-icons/pi";
import { cn } from "@/lib/cn";
import {
  pagerArrow,
  pagerRoot,
  pagerDivider,
  pagerLabel,
  pagerRow,
  pagerTile,
  pagerTileNext,
  pagerTilePrevious,
  pagerTitle,
  sectionBleed,
  sectionInner,
} from "./projectStage.variants";
import { CASE_STUDY_ROUTE } from "../constants/projectStage.constants";
import type { ProjectPagerProps } from "../types/projectStage.types";

const ProjectPager: React.FC<ProjectPagerProps> = ({
  previousProject,
  nextProject,
}) => {
  if (!previousProject && !nextProject) return null;

  return (
    <nav
      aria-label="Project navigation"
      className={cn(pagerRoot, sectionBleed)}
    >
      <div className={cn(sectionInner, pagerRow)}>
        {previousProject ? (
          <Link
            href={`${CASE_STUDY_ROUTE}/${previousProject.id}`}
            className={cn(pagerTile, pagerTilePrevious)}
          >
            <PiArrowLeft aria-hidden className={pagerArrow} />

            <span className="flex min-w-0 flex-col gap-1">
              <span className={pagerLabel}>Previous</span>
              <span className={pagerTitle}>{previousProject.title}</span>
            </span>
          </Link>
        ) : (
          <div className={pagerTile} />
        )}

        {previousProject && nextProject && <div className={pagerDivider} />}

        {nextProject ? (
          <Link
            href={`${CASE_STUDY_ROUTE}/${nextProject.id}`}
            className={cn(pagerTile, pagerTileNext)}
          >
            <span className="flex min-w-0 flex-col gap-1">
              <span className={pagerLabel}>Next</span>
              <span className={pagerTitle}>{nextProject.title}</span>
            </span>

            <PiArrowRight aria-hidden className={pagerArrow} />
          </Link>
        ) : (
          <div className={pagerTile} />
        )}
      </div>
    </nav>
  );
};

export default ProjectPager;
