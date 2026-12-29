import { cn } from "@/lib/cn";
import {
  ACCENT_SURFACES,
  PROJECT_FOLDER_BODY,
  PROJECT_FOLDER_PREVIEW,
} from "@/lib/variants";
import { cva } from "class-variance-authority";

export const boardRoot = "dot-grid overflow-hidden";

/** The part of the board beside the intro. A mask here would switch off the folders' backdrop blur, so the edge fades with an overlay. */
export const boardVisibleArea =
  "pointer-events-none absolute inset-y-0 right-0 left-[42rem] after:absolute after:inset-y-0 after:left-0 after:w-6 after:bg-gradient-to-r after:from-surface-page after:to-transparent";

/** Ignores the pointer, so a press between folders reaches the board and pans.
 *  Isolated so the folders stay below the edge fade before the first pan too. */
export const boardPanLayer =
  "pointer-events-none absolute top-1/2 left-1/2 isolate flex items-center justify-center";

export const boardGrid =
  "relative grid w-[calc(100vw-42rem)] max-w-3xl grid-cols-2 gap-x-6 gap-y-12 px-6 xl:gap-x-12";

export const folderSlot = "pointer-events-auto relative even:top-8";

export const techFolderSlot = "pointer-events-auto absolute top-1/2 left-1/2";

export const folderLink =
  "group flex flex-col items-center rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export const folderPreviewVariants = cva(PROJECT_FOLDER_PREVIEW, {
  variants: { color: ACCENT_SURFACES },
  defaultVariants: { color: "blue" },
});

export const folderBody = cn(PROJECT_FOLDER_BODY, "min-h-28 gap-1");

export const folderTitle =
  "w-fit font-display text-small xl:text-body font-bold text-text-strong";

export const folderMeta = "font-ui text-tiny text-text-muted";
