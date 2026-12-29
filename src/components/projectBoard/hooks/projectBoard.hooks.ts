"use client";

import { useReducedMotion } from "motion/react";
import { SPRINGY_DRAG, STILL_DRAG } from "../constants/projectBoard.constants";

/** The drag feel shared by the canvas and everything on it. */
export const useBoardDrag = () => {
  const prefersReducedMotion = useReducedMotion();

  return prefersReducedMotion ? STILL_DRAG : SPRINGY_DRAG;
};
