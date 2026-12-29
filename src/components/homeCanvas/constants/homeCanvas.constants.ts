import { KEYBOARD_NUDGE } from "@/constants/canvas";
import type { Offset } from "../types/homeCanvas.types";

export const ARROW_DELTAS: Record<string, Offset> = {
  ArrowUp: { x: 0, y: -KEYBOARD_NUDGE },
  ArrowDown: { x: 0, y: KEYBOARD_NUDGE },
  ArrowLeft: { x: -KEYBOARD_NUDGE, y: 0 },
  ArrowRight: { x: KEYBOARD_NUDGE, y: 0 },
};

export const TUTORIAL_STORAGE_KEY = "portfolio:tutorial-canvas-seen";

/** The folder the stage 1 hint points at. */
export const TUTORIAL_STAGE1_FOLDER_ID = "react";
