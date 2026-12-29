import { cn } from "@/lib/cn";
import {
  ACCENT_SURFACES,
  PROJECT_FOLDER_BODY,
  PROJECT_FOLDER_PREVIEW,
} from "@/lib/variants";
import { cva } from "class-variance-authority";

export const projectCardVariants = cva("group relative w-full", {
  variants: {
    layout: {
      stacked: "flex flex-col items-center",
      wide: "grid grid-cols-[3fr_2fr] items-center",
    },
  },
  defaultVariants: { layout: "stacked" },
});

export const projectCardPreviewVariants = cva(PROJECT_FOLDER_PREVIEW, {
  variants: {
    color: ACCENT_SURFACES,
    layout: { stacked: "", wide: "w-full" },
  },
  defaultVariants: { color: "blue", layout: "stacked" },
});

export const projectCardStretchedLink =
  "absolute inset-0 z-0 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const projectLinks = "flex shrink-0 flex-wrap gap-2";

/** Sits above the stretched link so the chip keeps its own click target. */
export const projectLinkAnchor = "relative z-10";

export const projectCardBodyVariants = cva(
  cn(PROJECT_FOLDER_BODY, "items-start gap-4 2xl:p-6"),
  {
    variants: {
      layout: {
        stacked: "flex-1",
        wide: "mt-0 -ml-10 w-[calc(100%+2.5rem)]",
      },
    },
    defaultVariants: { layout: "stacked" },
  },
);

export const projectCardHeaderGroup = "flex w-full flex-col items-start gap-1";

export const projectCardTitleRow = "flex w-full flex-col items-start gap-2";

export const projectCardTitle =
  "min-w-0 font-display text-[18px] leading-none font-bold text-text-strong 2xl:text-code";

export const projectCardMeta =
  "w-full text-small text-text-muted 2xl:text-body";

export const projectCardBlurb =
  "w-full text-small text-text-strong 2xl:text-body";

export const projectCardRoleGroup = "flex w-full flex-col items-start gap-1";

export const projectCardRole =
  "w-full text-small text-text-strong 2xl:text-body";

export const projectCardTech =
  "w-full font-code text-small text-text-muted 2xl:text-[16px]";
