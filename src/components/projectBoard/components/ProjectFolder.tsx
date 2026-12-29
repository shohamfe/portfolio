"use client";

import ProjectTitleTransition from "@/components/projectTitleTransition/ProjectTitleTransition";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { caseStudyHref } from "@/constants/caseStudyPages";
import { PROJECT_FOLDER_IMAGE_SIZES } from "../constants/projectBoard.constants";
import { useBoardDrag } from "../hooks/projectBoard.hooks";
import type { ProjectFolderProps } from "../types/projectBoard.types";
import {
  folderBody,
  folderLink,
  folderMeta,
  folderPreviewVariants,
  folderSlot,
  folderTitle,
} from "./projectBoard.variants";

const ProjectFolder: React.FC<ProjectFolderProps> = ({
  project,
  boundaryRef,
  folderRef,
  onDragged,
}) => {
  const boardDrag = useBoardDrag();
  const wasDragged = useRef(false);

  const handleDragStart = () => {
    wasDragged.current = true;
    onDragged();
  };

  const handleClick = (event: React.MouseEvent) => {
    // Releasing a drag fires a click; a keyboard click has detail 0 and must navigate.
    if (wasDragged.current && event.detail > 0) event.preventDefault();
  };

  return (
    <motion.li
      id={project.id}
      ref={folderRef}
      data-grabbable
      className={folderSlot}
      drag
      {...boardDrag}
      dragConstraints={boundaryRef}
      whileDrag={{ zIndex: 50 }}
      onPointerDown={() => {
        wasDragged.current = false;
      }}
      onDragStart={handleDragStart}
    >
      <Link
        href={caseStudyHref(project.id)}
        draggable={false}
        onClick={handleClick}
        className={folderLink}
      >
        <span className={folderPreviewVariants({ color: project.accent })}>
          <Image
            src={project.image}
            alt=""
            fill
            sizes={PROJECT_FOLDER_IMAGE_SIZES}
            draggable={false}
            className="object-cover"
          />
        </span>

        <span className={folderBody}>
          <ProjectTitleTransition projectId={project.id}>
            <span className={folderTitle}>{project.title}</span>
          </ProjectTitleTransition>
          <span className={folderMeta}>{project.meta}</span>
        </span>
      </Link>
    </motion.li>
  );
};

export default ProjectFolder;
