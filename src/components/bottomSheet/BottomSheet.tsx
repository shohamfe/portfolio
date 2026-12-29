"use client";

import { SHEET_EXPANDED, SHEET_HINT } from "@/constants/mobile";
import { cn } from "@/lib/cn";
import { motion } from "motion/react";
import {
  sectionUnderline,
  sheetBackdrop,
  sheetCanvasArea,
  sheetCanvasLayer,
  sheetGrip,
  sheetGripBar,
  sheetHandle,
  sheetHint,
  sheetRoot,
  sheetTitle,
  sheetTitleBlock,
} from "./components/bottomSheet.variants";
import type { BottomSheetProps } from "./types/bottomSheet.types";

/** Pull-up tray: two positions (peeking/expanded). Canvas fills entire area including behind title
 *. Only grip bar initiates drag; canvas handles its own gestures. */
const BottomSheet: React.FC<BottomSheetProps> = ({
  sheet,
  title,
  children,
}) => {
  const {
    ref,
    y,
    isExpanded,
    isSliding,
    collapse,
    handleGripClick,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  } = sheet;

  return (
    <>
      {isExpanded && (
        <div aria-hidden className={sheetBackdrop} onClick={collapse} />
      )}

      <motion.section
        id="mobile-sheet"
        ref={ref}
        aria-label={title}
        className={cn(
          sheetRoot,
          isSliding && "transition-transform duration-300 ease-out",
        )}
        style={{ height: SHEET_EXPANDED, y }}
      >
        <div
          id="mobile-sheet-grip"
          className={sheetGripBar}
          onClick={handleGripClick}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <button
            type="button"
            aria-expanded={isExpanded}
            aria-controls="mobile-sheet"
            aria-label={isExpanded ? `Collapse ${title}` : `Expand ${title}`}
            className={sheetGrip}
          >
            <span aria-hidden className={sheetHandle} />

            <span className={sheetHint}>{SHEET_HINT}</span>
          </button>

          <div id="mobile-sheet-title" className={sheetTitleBlock}>
            <h2 className={sheetTitle}>{title}</h2>

            <span aria-hidden className={sectionUnderline} />
          </div>
        </div>

        <div className={sheetCanvasArea} id="mobile-sheet-canvas">
          <div className={sheetCanvasLayer}>{children}</div>
        </div>
      </motion.section>
    </>
  );
};

export default BottomSheet;
