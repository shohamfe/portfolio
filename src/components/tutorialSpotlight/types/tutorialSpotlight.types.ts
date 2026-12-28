import type { RefObject } from "react";

export type TutorialSpotlightStage =
  "checking" | "hidden" | "stage1" | "stage2" | "dismissed";

export interface TutorialSpotlightStageContent {
  label: string;
  ariaText: string;
}

export interface TutorialSpotlightProps {
  /** Element the stage 2 label is centered in. */
  containerRef: RefObject<HTMLElement | null>;
  /** Element the stage 1 label is anchored to. */
  stage1TargetRef: RefObject<HTMLElement | null>;
  storageKey: string;
  stage1: TutorialSpotlightStageContent;
  /** Omit for a single-stage walkthrough - stage1Complete then goes straight
   *  to dismissed. */
  stage2?: TutorialSpotlightStageContent;
  stage1Complete: boolean;
}

export interface SpotlightLabelProps {
  containerRect: DOMRect;
  targetRect: DOMRect;
  text: string;
  isVisible: boolean;
  instant: boolean;
  /** True for a container-sized target (stage 2): centers in the visible
   *  portion of the container instead of anchoring below/above the target,
   *  since "below the whole canvas" is usually off-screen. */
  centered: boolean;
}
