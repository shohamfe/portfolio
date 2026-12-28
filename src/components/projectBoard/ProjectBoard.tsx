"use client";

import { useRef, useState } from "react";
import { TUTORIAL_STORAGE_KEY } from "@/components/homeCanvas/constants/homeCanvas.constants";
import TutorialSpotlight from "@/components/tutorialSpotlight/TutorialSpotlight";
import { CASE_STUDY_PROJECTS } from "@/content/caseStudy";
import { HOME_WORK_TITLE } from "@/content/home";
import { cn } from "@/lib/cn";
import { boardGrid, boardRoot } from "./components/projectBoard.variants";
import ProjectFolder from "./components/ProjectFolder";
import { PROJECT_BOARD_TUTORIAL } from "./constants/projectBoard.constants";
import type { ProjectBoardProps } from "./types/projectBoard.types";

/** The home page's draggable project folders, each one a link to its case study. */
const ProjectBoard: React.FC<ProjectBoardProps> = ({ className }) => {
  const boardRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const firstFolderRef = useRef<HTMLLIElement>(null);
  const [hasDragged, setHasDragged] = useState(false);

  return (
    <section
      id="project-board"
      ref={boardRef}
      aria-label={HOME_WORK_TITLE}
      className={cn(boardRoot, className)}
    >
      <ul ref={gridRef} className={boardGrid}>
        {CASE_STUDY_PROJECTS.map((project, index) => (
          <ProjectFolder
            key={project.id}
            project={project}
            boundaryRef={gridRef}
            folderRef={index === 0 ? firstFolderRef : undefined}
            onDragged={() => setHasDragged(true)}
          />
        ))}
      </ul>

      <TutorialSpotlight
        containerRef={boardRef}
        stage1TargetRef={firstFolderRef}
        storageKey={TUTORIAL_STORAGE_KEY}
        stage1={PROJECT_BOARD_TUTORIAL}
        stage1Complete={hasDragged}
      />
    </section>
  );
};

export default ProjectBoard;
