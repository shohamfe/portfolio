import WebGL from "three/addons/capabilities/WebGL.js";
import PlainLightboxMedia from "../components/PlainLightboxMedia";

/** Carries three.js, so it stays out of the page's initial JavaScript. */
export const loadGlassCanvas = () =>
  import("../components/GlassTransitionCanvas")
    .then((canvasModule) =>
      WebGL.isWebGL2Available() ? canvasModule.default : PlainLightboxMedia,
    )
    .catch(() => PlainLightboxMedia);
