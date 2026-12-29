"use client";

import { motion, useDragControls } from "motion/react";
import { useRef, useState } from "react";
import { TUTORIAL_STORAGE_KEY } from "@/components/homeCanvas/constants/homeCanvas.constants";
import TutorialSpotlight from "@/components/tutorialSpotlight/TutorialSpotlight";
import { TECH_FOLDERS } from "@/constants/tech";
import { CASE_STUDY_PROJECTS } from "@/content/caseStudy";
import { HOME_WORK_TITLE, PROJECT_BOARD_TUTORIAL } from "@/content/home";
import { cn } from "@/lib/cn";
import {
  boardGrid,
  boardPanLayer,
  boardRoot,
  boardVisibleArea,
} from "./components/projectBoard.variants";
import ProjectFolder from "./components/ProjectFolder";
import TechFolderItem from "./components/TechFolderItem";
import { CANVAS_SIZE } from "./constants/projectBoard.constants";
import { useBoardDrag } from "./hooks/projectBoard.hooks";
import type { ProjectBoardProps } from "./types/projectBoard.types";

/** The home page's pannable canvas: project folders that link to their case
 *  studies, with the technologies scattered around them. */
const ProjectBoard: React.FC<ProjectBoardProps> = ({ className }) => {
  const boardRef = useRef<HTMLElement>(null);
  const visibleAreaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const firstFolderRef = useRef<HTMLLIElement>(null);
  const [hasDragged, setHasDragged] = useState(false);
  const panControls = useDragControls();
  const boardDrag = useBoardDrag();

  const startPan = (event: React.PointerEvent) => {
    if (event.target === event.currentTarget) panControls.start(event);
  };

  return (
    <section
      id="project-board"
      ref={boardRef}
      aria-label={HOME_WORK_TITLE}
      data-grabbable
      className={cn(boardRoot, className)}
      onPointerDown={startPan}
    >
      <div ref={visibleAreaRef} className={boardVisibleArea}>
        <motion.div
          ref={canvasRef}
          className={boardPanLayer}
          style={{
            width: CANVAS_SIZE.width,
            height: CANVAS_SIZE.height,
            marginLeft: -CANVAS_SIZE.width / 2,
            marginTop: -CANVAS_SIZE.height / 2,
          }}
          drag
          dragListener={false}
          dragControls={panControls}
          dragConstraints={visibleAreaRef}
          {...boardDrag}
        >
          <div aria-hidden>
            {TECH_FOLDERS.map((folder) => (
              <TechFolderItem
                key={folder.id}
                folder={folder}
                boundaryRef={canvasRef}
              />
            ))}
          </div>

          <ul className={boardGrid}>
            {CASE_STUDY_PROJECTS.map((project, index) => (
              <ProjectFolder
                key={project.id}
                project={project}
                boundaryRef={canvasRef}
                folderRef={index === 0 ? firstFolderRef : undefined}
                onDragged={() => setHasDragged(true)}
              />
            ))}
          </ul>
        </motion.div>
      </div>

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
