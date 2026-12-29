export const NAV_FOOTPRINT = 104;

/** Bottom padding that lets a scroller's last content clear the nav. */
export const NAV_CLEARANCE = `calc(${NAV_FOOTPRINT}px + var(--browser-bar-overlap))`;

export const SHEET_PEEK_GAP = 56;

export const SHEET_TOP_GAP = 16;

export const SHEET_EXPANDED = `calc(100dvh + var(--browser-bar-overlap) - env(safe-area-inset-top) - ${SHEET_TOP_GAP}px)`;

export const SHEET_HINT = "Swipe up to explore • Drag cards to rearrange";

export const MOBILE_CANVAS_ORIGIN = { x: -944, y: -918 };

export const MOBILE_QUERY = "(max-width: 1023px)";
