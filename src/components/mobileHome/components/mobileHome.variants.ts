import { TEXT_LINK } from "@/lib/variants";

export const mobileRoot =
  "relative flex min-h-0 flex-1 flex-col overflow-hidden bg-surface-page";

export const mobileScroll =
  "flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden px-5";

export const bioSections = "flex flex-col gap-4 overflow-y-auto pb-6 pt-4";

export const bioSection = "flex flex-col gap-2";

export const bioHeader = "flex flex-col items-start gap-1";

export const bioHeading = "font-display text-[24px] font-extrabold text-black";

export const bioParagraph = "font-ui text-small text-text-muted";

export const bioLink = `${TEXT_LINK} font-ui text-small`;

export const projectLinks = "flex w-full flex-col gap-3";

export const projectLink =
  "flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const projectLinkImage =
  "relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border border-solid border-border-subtle";

export const projectLinkText = "flex min-w-0 flex-col";

export const projectLinkTitle = "w-fit font-body text-body text-text-strong";

export const projectLinkMeta = "font-ui text-tiny text-text-muted";
