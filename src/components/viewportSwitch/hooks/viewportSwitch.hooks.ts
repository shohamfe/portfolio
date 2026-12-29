"use client";

import { MOBILE_QUERY } from "@/constants/mobile";
import { useLayoutEffect, useState } from "react";

// Starts false to match the server's HTML; later pages then mount the right tree at once.
let lastKnownIsMobile = false;

export const useIsMobile = (): boolean => {
  const [isMobile, setIsMobile] = useState(() => lastKnownIsMobile);

  useLayoutEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const sync = () => {
      lastKnownIsMobile = mql.matches;
      setIsMobile(mql.matches);
    };

    sync();
    mql.addEventListener("change", sync);

    return () => mql.removeEventListener("change", sync);
  }, []);

  return isMobile;
};
