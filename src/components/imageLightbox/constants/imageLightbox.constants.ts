export const LIGHTBOX_TRANSITION = { duration: 0.25, ease: "easeOut" } as const;

/** The reference's "Default" glass preset - refraction, chromatic
 *  aberration, bubble clarity, edge glow and liquid flow all at 1.0. */
export const GLASS_UNIFORM_DEFAULTS = {
  refractionStrength: 1.0,
  chromaticAberration: 1.0,
  bubbleClarity: 1.0,
  edgeGlow: 1.0,
  liquidFlow: 1.0,
} as const;

/** In CSS pixels. Matches the rounded-2xl of the non-WebGL fallback. */
export const GLASS_CORNER_RADIUS = 16;

/** How long a next/previous crossfade takes to sweep across the frame. */
export const GLASS_TRANSITION_DURATION_S = 1.1;

/** The figure's max width in CSS pixels; next/image serves it at 2x. */
export const GALLERY_IMAGE_SIZE = 1024;

export const IDLE_FALLBACK_DELAY_MS = 500;
