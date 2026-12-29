export const PROJECT_FOLDER_IMAGE_SIZES = "(max-width: 1279px) 20vw, 360px";

/** Large enough to hold every position in TECH_POSITIONS. */
export const CANVAS_SIZE = { width: 1800, height: 1740 };

/** Lets a drag stretch past its limit, then springs it back. */
export const SPRINGY_DRAG = {
  dragElastic: 0.35,
  dragMomentum: true,
  dragTransition: { power: 0.25, bounceStiffness: 260, bounceDamping: 22 },
} as const;

/** For visitors who prefer reduced motion. */
export const STILL_DRAG = { dragElastic: 0, dragMomentum: false } as const;

/** Where each technology sits, measured from the centre of the canvas to the
 *  centre of its folder. The middle is left free for the project folders. */
export const TECH_POSITIONS: Readonly<
  Record<string, { x: number; y: number }>
> = {
  react: { x: -250, y: -415 },
  typescript: { x: 20, y: -435 },
  nextjs: { x: 270, y: -400 },
  tailwind: { x: -270, y: 430 },
  nodejs: { x: 0, y: 420 },
  claude: { x: 260, y: 440 },
  figma: { x: 520, y: -170 },
  tanstack: { x: 540, y: 110 },
  javascript: { x: 510, y: -470 },
  mui: { x: 520, y: 420 },
  aws: { x: 770, y: -50 },
  mongodb: { x: -780, y: 20 },
  github: { x: -770, y: -300 },
  gemini: { x: -510, y: -430 },
  vite: { x: -520, y: 440 },
  "react-router": { x: -510, y: -140 },
  axios: { x: -530, y: 140 },
  html5: { x: -370, y: -720 },
  css3: { x: -110, y: -750 },
  framer: { x: 150, y: -730 },
  vitest: { x: 410, y: -735 },
  npm: { x: -390, y: 730 },
  jira: { x: -130, y: 710 },
  illustrator: { x: 140, y: 745 },
  photoshop: { x: 410, y: 720 },
};
