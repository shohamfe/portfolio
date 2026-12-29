"use client";

import {
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { cn } from "@/lib/cn";
import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import WebGL from "three/addons/capabilities/WebGL.js";
import { PiCaretLeft, PiCaretRight, PiX } from "react-icons/pi";
import PlainLightboxMedia from "./components/PlainLightboxMedia";
import {
  lightboxArrow,
  lightboxArrowLeft,
  lightboxArrowRight,
  lightboxBackdrop,
  lightboxClose,
  lightboxFigure,
  lightboxOverlay,
} from "./components/imageLightbox.variants";
import { LIGHTBOX_TRANSITION } from "./constants/imageLightbox.constants";
import type { ImageGalleryModalProps } from "./types/imageLightbox.types";

// Carries three.js, so it only downloads once a gallery is opened.
const GlassTransitionCanvas = dynamic(
  () =>
    import("./components/GlassTransitionCanvas")
      .then((canvasModule) =>
        WebGL.isWebGL2Available() ? canvasModule.default : PlainLightboxMedia,
      )
      .catch(() => PlainLightboxMedia),
  { ssr: false },
);

/** One modal shared by every thumbnail on the page - opened at whichever
 *  index a thumbnail was clicked at, then steppable with prev/next without
 *  closing. Open/close is a plain scale-and-fade over a blurred backdrop;
 *  moving between images crossfades with the glass shader instead. */
const ImageGalleryModal: React.FC<ImageGalleryModalProps> = ({ gallery }) => {
  const { items, openIndex, isOpen, close, next, previous } = gallery;

  const {
    refs: { setFloating },
    context,
  } = useFloating({
    open: isOpen,
    onOpenChange: (open) => {
      if (!open) close();
    },
  });

  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "dialog" });
  const { getFloatingProps } = useInteractions([dismiss, role]);

  const current = openIndex === null ? null : items[openIndex];
  const hasMultiple = items.length > 1;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") previous();
    else if (event.key === "ArrowRight") next();
  };

  const handleClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <FloatingPortal>
      <AnimatePresence>
        {isOpen && current && (
          <FloatingOverlay lockScroll className={lightboxOverlay}>
            <motion.div
              className={lightboxBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={LIGHTBOX_TRANSITION}
            />

            {/* Fills the screen, so useDismiss never sees a press outside it
             *  and handleClick closes the modal instead. Not display:contents:
             *  Safari misplaces absolutely positioned descendants of one. */}
            <FloatingFocusManager context={context}>
              <div
                ref={setFloating}
                className="absolute inset-0 grid place-items-center"
                {...getFloatingProps({
                  onKeyDown: handleKeyDown,
                  onClick: handleClick,
                })}
              >
                <motion.div
                  className={lightboxFigure}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={LIGHTBOX_TRANSITION}
                >
                  <GlassTransitionCanvas
                    src={current.src}
                    alt={current.alt}
                    type={current.type}
                    className="size-full"
                    onClickOutside={close}
                  />
                </motion.div>

                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous image"
                      className={cn(lightboxArrow, lightboxArrowLeft)}
                      onClick={previous}
                    >
                      <PiCaretLeft aria-hidden />
                    </button>

                    <button
                      type="button"
                      aria-label="Next image"
                      className={cn(lightboxArrow, lightboxArrowRight)}
                      onClick={next}
                    >
                      <PiCaretRight aria-hidden />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  aria-label="Close"
                  className={lightboxClose}
                  onClick={close}
                >
                  <PiX aria-hidden />
                </button>
              </div>
            </FloatingFocusManager>
          </FloatingOverlay>
        )}
      </AnimatePresence>
    </FloatingPortal>
  );
};

export default ImageGalleryModal;
