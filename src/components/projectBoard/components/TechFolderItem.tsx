"use client";

import Folder from "@/components/folder/Folder";
import { FOLDER_HEIGHT, FOLDER_WIDTH } from "@/constants/canvas";
import { motion } from "motion/react";
import { TECH_POSITIONS } from "../constants/projectBoard.constants";
import { useBoardDrag } from "../hooks/projectBoard.hooks";
import type { TechFolderItemProps } from "../types/projectBoard.types";
import { techFolderSlot } from "./projectBoard.variants";

const TechFolderItem: React.FC<TechFolderItemProps> = ({
  folder,
  boundaryRef,
}) => {
  const boardDrag = useBoardDrag();
  const position = TECH_POSITIONS[folder.id];

  if (!position) return null;

  return (
    <motion.div
      data-grabbable
      className={techFolderSlot}
      style={{
        marginLeft: position.x - FOLDER_WIDTH / 2,
        marginTop: position.y - FOLDER_HEIGHT / 2,
      }}
      drag
      {...boardDrag}
      dragConstraints={boundaryRef}
      whileDrag={{ zIndex: 50 }}
    >
      <Folder folder={folder} />
    </motion.div>
  );
};

export default TechFolderItem;
