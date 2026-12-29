"use client";

import { cn } from "@/lib/cn";
import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  GLASS_CORNER_RADIUS,
  GLASS_TRANSITION_DURATION_S,
  GLASS_UNIFORM_DEFAULTS,
} from "../constants/imageLightbox.constants";
import {
  GLASS_FRAGMENT_SHADER,
  GLASS_VERTEX_SHADER,
} from "../constants/glassShader";
import { isOutsideContainedMedia } from "../helpers/imageLightbox.helpers";
import { loadGalleryImage } from "../helpers/loadGalleryImage";
import type { LightboxMediaProps } from "../types/imageLightbox.types";

const loadImageTexture = async (src: string): Promise<THREE.Texture> => {
  const image = await loadGalleryImage(src);
  const texture = new THREE.Texture(image);
  texture.minFilter = texture.magFilter = THREE.LinearFilter;
  texture.userData.size = new THREE.Vector2(
    image.naturalWidth,
    image.naturalHeight,
  );
  texture.needsUpdate = true;

  return texture;
};

/** Resolves once a frame has really been shown, and leaves the video paused
 *  there. Safari reports data as loaded before it has a frame to draw. */
const loadVideoTexture = (src: string): Promise<THREE.VideoTexture> =>
  new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.onerror = reject;
    video.ontimeupdate = () => {
      if (video.currentTime === 0) return;

      video.ontimeupdate = null;
      video.pause();
      const texture = new THREE.VideoTexture(video);
      texture.userData.size = new THREE.Vector2(
        video.videoWidth,
        video.videoHeight,
      );
      texture.addEventListener("dispose", () => video.pause());
      resolve(texture);
    };
    video.src = src;
    video.play().catch(reject);
  });

/** Stand-in for uTexture1 before any image has loaded, so the very first
 *  reveal wipes in from transparency (showing the modal's backdrop) instead
 *  of from a previous real image. Shared and never disposed - it's a single
 *  1x1 pixel, reused across every canvas instance for the whole page life. */
const BLANK_TEXTURE = new THREE.DataTexture(
  new Uint8Array([0, 0, 0, 0]),
  1,
  1,
  THREE.RGBAFormat,
);
BLANK_TEXTURE.needsUpdate = true;

interface SceneRefs {
  material: THREE.ShaderMaterial;
  /** The texture currently promoted to uTexture1 - disposed once a
   *  transition replaces it, so GPU memory doesn't grow with every image
   *  visited. Safari in particular degrades hard once this leaks. */
  currentTexture: THREE.Texture | null;
  stopTween: (() => void) | null;
}

/** Displays `src` on a Three.js quad, crossfading to it with the glass
 *  refraction shader whenever it changes instead of cutting directly. Sized
 *  to whatever box its wrapping element occupies, not the viewport. */
const GlassTransitionCanvas: React.FC<LightboxMediaProps> = ({
  src,
  alt,
  videoSrc,
  className,
  onClickOutside,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<SceneRefs | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let animationFrame = 0;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTexture1: { value: null },
        uTexture2: { value: null },
        uProgress: { value: 0 },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uTexture1Size: { value: new THREE.Vector2(1, 1) },
        uTexture2Size: { value: new THREE.Vector2(1, 1) },
        uRefractionStrength: {
          value: GLASS_UNIFORM_DEFAULTS.refractionStrength,
        },
        uChromaticAberration: {
          value: GLASS_UNIFORM_DEFAULTS.chromaticAberration,
        },
        uBubbleClarity: { value: GLASS_UNIFORM_DEFAULTS.bubbleClarity },
        uEdgeGlow: { value: GLASS_UNIFORM_DEFAULTS.edgeGlow },
        uLiquidFlow: { value: GLASS_UNIFORM_DEFAULTS.liquidFlow },
        uCornerRadius: { value: GLASS_CORNER_RADIUS },
      },
      vertexShader: GLASS_VERTEX_SHADER,
      fragmentShader: GLASS_FRAGMENT_SHADER,
    });
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    sceneRef.current = {
      material,
      currentTexture: null,
      stopTween: null,
    };

    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      material.uniforms.uResolution.value.set(clientWidth, clientHeight);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Safari may skip frame callbacks for a video outside the DOM, so its
    // frames are uploaded here instead of relying on VideoTexture alone.
    const refreshVideoFrame = (texture: THREE.Texture | null) => {
      if (texture instanceof THREE.VideoTexture) texture.needsUpdate = true;
    };

    const render = () => {
      refreshVideoFrame(material.uniforms.uTexture1.value);
      refreshVideoFrame(material.uniforms.uTexture2.value);
      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationFrame);
      sceneRef.current?.stopTween?.();

      // Textures aren't freed by material/renderer disposal - only the two
      // that could still be live at this point are uTexture1 (whatever
      // currentTexture points at) and, if a transition was mid-flight,
      // uTexture2's not-yet-promoted texture.
      sceneRef.current?.currentTexture?.dispose();
      const uTexture2Value = material.uniforms.uTexture2
        .value as THREE.Texture | null;
      if (
        uTexture2Value &&
        uTexture2Value !== sceneRef.current?.currentTexture
      ) {
        uTexture2Value.dispose();
      }

      sceneRef.current = null;
      resizeObserver.disconnect();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    let isCancelled = false;
    const { material } = scene;

    // Without a playable video (Low Power Mode, say) the still image stays.
    const videoTexturePromise = videoSrc
      ? loadVideoTexture(videoSrc).catch(() => null)
      : null;

    const showTexture = (texture: THREE.Texture) => {
      material.uniforms.uTexture1.value = texture;
      material.uniforms.uTexture1Size.value = texture.userData.size;
      material.uniforms.uProgress.value = 0;
      scene.currentTexture?.dispose();
      scene.currentTexture = texture;
    };

    const playVideo = async () => {
      const videoTexture = await videoTexturePromise;
      if (!videoTexture || isCancelled || !sceneRef.current) return;

      showTexture(videoTexture);
      await videoTexture.image.play().catch(() => undefined);
    };

    loadImageTexture(src).then((texture) => {
      if (isCancelled || !sceneRef.current) return;

      // First load has no previous real image to wipe from, so uTexture1
      // falls back to the shared blank texture - the reveal then plays the
      // same way it does on every later navigation, just wiping in from
      // transparency instead of from a prior photo.
      const previousTexture = scene.currentTexture ?? BLANK_TEXTURE;
      material.uniforms.uTexture1.value = previousTexture;
      material.uniforms.uTexture1Size.value =
        scene.currentTexture?.userData.size ?? texture.userData.size;

      // Clicking next/previous again before the current transition finishes
      // stops it without running onComplete, so whatever was mid-flight in
      // uTexture2 would never get promoted or disposed - free it now.
      const abandoned = material.uniforms.uTexture2
        .value as THREE.Texture | null;
      if (abandoned && abandoned !== scene.currentTexture) {
        abandoned.dispose();
      }

      material.uniforms.uTexture2.value = texture;
      material.uniforms.uTexture2Size.value = texture.userData.size;
      material.uniforms.uProgress.value = 0;

      scene.stopTween?.();
      const controls = animate(0, 1, {
        duration: GLASS_TRANSITION_DURATION_S,
        ease: "easeInOut",
        onUpdate: (value) => {
          material.uniforms.uProgress.value = value;
        },
        onComplete: () => {
          showTexture(texture);
          void playVideo();
        },
      });
      scene.stopTween = () => controls.stop();
    });

    return () => {
      isCancelled = true;
      void videoTexturePromise?.then((videoTexture) => {
        if (videoTexture !== scene.currentTexture) videoTexture?.dispose();
      });
    };
  }, [src, videoSrc]);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const scene = sceneRef.current;
    if (!scene) return;

    const box = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - box.left, y: event.clientY - box.top };
    const mediaSize = scene.material.uniforms.uTexture2Size
      .value as THREE.Vector2;

    if (isOutsideContainedMedia(point, box, mediaSize)) onClickOutside();
  };

  return (
    <div
      ref={containerRef}
      className={cn("relative", className)}
      onClick={handleClick}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="size-full"
      />
    </div>
  );
};

export default GlassTransitionCanvas;
