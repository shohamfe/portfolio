import { ViewTransition } from "react";
import type { PageTransitionProps } from "./types/pageTransition.types";

/** Belongs in each page, not the layout: a layout persists across navigations, so it never enters or exits. */
const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
};

export default PageTransition;
