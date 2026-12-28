import { ACCENT_SURFACES } from "@/lib/variants";
import { cva } from "class-variance-authority";

export const projectCardVariants = cva(
  "overflow-hidden rounded-2xl border border-solid shadow-folder transition duration-200 hover:-translate-y-1 hover:shadow-logo-card",
  {
    variants: {
      color: ACCENT_SURFACES,
      layout: {
        stacked: "",
        wide: "grid grid-cols-[3fr_2fr] items-center",
      },
    },
    defaultVariants: { color: "blue", layout: "stacked" },
  },
);

export const projectCardStretchedLink =
  "absolute inset-0 z-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

/** Sits above the stretched link so the chip keeps its own click target. */
export const projectLinkAnchor = "relative z-10";

export const projectCardImageSlot =
  "relative aspect-video w-full shrink-0 overflow-hidden";

export const projectCardImageVariants = cva("object-cover", {
  variants: {
    layout: { stacked: "mask-b-from-70%", wide: "mask-r-from-80%" },
  },
  defaultVariants: { layout: "stacked" },
});

export const projectCardBody =
  "relative flex w-full flex-col items-start gap-4 p-4 2xl:p-6";

export const projectCardHeaderGroup = "flex w-full flex-col items-start gap-1";

export const projectCardTitleRow =
  "flex w-full items-start justify-between gap-4";

export const projectCardTitle =
  "min-w-0 font-display text-[18px] leading-none text-text-strong 2xl:text-code";

export const projectCardMeta =
  "w-full text-small text-text-muted 2xl:text-body";

export const projectCardBlurb =
  "w-full text-small text-text-strong 2xl:text-body";

export const projectCardRoleGroup = "flex w-full flex-col items-start gap-1";

export const projectCardRole =
  "w-full text-small text-text-strong 2xl:text-body";

export const projectCardTech =
  "w-full font-code text-small text-text-muted 2xl:text-[16px]";
