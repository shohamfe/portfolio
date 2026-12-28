export interface ResumeCardPlacement {
  id: string;
  topPercent: number;
  left: number;
  rotation: number;
  depth: number;
}

export const RESUME_CARD_PLACEMENTS: readonly ResumeCardPlacement[] = [
  { id: "impact", topPercent: 4, left: 24, rotation: -4, depth: 0.9 },
  { id: "real-time", topPercent: 34, left: 188, rotation: 4, depth: 0.45 },
  { id: "ai-tools", topPercent: 64, left: 30, rotation: -3, depth: 0.75 },
];

/** Shared between the desktop (ResumeCardField) and mobile (MobileNoteCanvas)
 *  note tutorial mounts, so seeing it on one breakpoint doesn't show it again
 *  on the other. */
export const TUTORIAL_NOTES_STORAGE_KEY = "portfolio:tutorial-notes-seen";

/** The card the notes hint points at. */
export const TUTORIAL_NOTES_STAGE1_CARD_ID = "impact";

export const TUTORIAL_NOTES_STAGE_1 = {
  label: "Drag me around",
  ariaText:
    "Tutorial: the Impact note can be dragged with a mouse, touch, or arrow keys.",
};
