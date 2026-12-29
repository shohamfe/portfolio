"use client";

import { useEffect } from "react";
import { IDLE_FALLBACK_DELAY_MS } from "../constants/imageLightbox.constants";
import { loadGalleryImage } from "../helpers/loadGalleryImage";
import { loadGlassCanvas } from "../helpers/loadGlassCanvas";
import type { GalleryItem } from "../types/imageLightbox.types";

/** Fetches what the gallery needs once the page has loaded and gone idle, so
 *  it opens instantly without competing with the page itself. */
export const useGalleryPreload = (items: readonly GalleryItem[]): void => {
  useEffect(() => {
    let isCancelled = false;

    const preload = () => {
      if (isCancelled) return;

      void loadGlassCanvas();
      items
        .filter((item) => item.type === "image")
        .forEach((item) => {
          loadGalleryImage(item.src).catch(() => undefined);
        });
    };

    const preloadWhenIdle = () => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(preload);
      } else {
        setTimeout(preload, IDLE_FALLBACK_DELAY_MS);
      }
    };

    if (document.readyState === "complete") {
      preloadWhenIdle();
    } else {
      window.addEventListener("load", preloadWhenIdle, { once: true });
    }

    return () => {
      isCancelled = true;
      window.removeEventListener("load", preloadWhenIdle);
    };
  }, [items]);
};
