import { ACCENT_SURFACES } from "@/lib/variants";
import { cva } from "class-variance-authority";

/** The left padding is the intro column's width, which sits above the board. */
export const boardRoot = "dot-grid overflow-hidden pl-[42rem]";

export const boardGrid =
  "mx-auto grid h-full max-w-3xl grid-cols-2 content-center gap-x-6 gap-y-12 px-6 xl:gap-x-12";

export const folderSlot = "relative even:top-8";

export const folderLink =
  "group flex flex-col items-center rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export const folderPreviewVariants = cva(
  "relative aspect-video w-11/12 overflow-hidden rounded-xl border border-solid shadow-note transition-transform duration-300 ease-out -rotate-2 group-hover:-translate-y-3 group-hover:-rotate-4",
  {
    variants: { color: ACCENT_SURFACES },
    defaultVariants: { color: "blue" },
  },
);

export const folderBody =
  "relative -mt-10 flex min-h-28 w-full flex-col gap-1 rounded-3xl border-2 border-solid border-white bg-white/80 p-4 shadow-folder backdrop-blur-md";

export const folderTitle =
  "font-display text-small xl:text-body font-bold text-text-strong";

export const folderMeta = "font-ui text-tiny text-text-muted";
