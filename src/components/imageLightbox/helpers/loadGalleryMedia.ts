import { getImageProps } from "next/image";
import { GALLERY_IMAGE_SIZE } from "../constants/imageLightbox.constants";
import type { GalleryItem } from "../types/imageLightbox.types";

/** Runs `load` once per source, so preloaded media needs no network when the
 *  gallery opens. A failed load is forgotten and can be retried. */
const cacheBySource = <Media>(load: (src: string) => Promise<Media>) => {
  const mediaBySource = new Map<string, Promise<Media>>();

  return (src: string): Promise<Media> => {
    const cachedMedia = mediaBySource.get(src);
    if (cachedMedia) return cachedMedia;

    const pendingMedia = load(src);
    mediaBySource.set(src, pendingMedia);
    pendingMedia.catch(() => mediaBySource.delete(src));

    return pendingMedia;
  };
};

export const loadGalleryImage = cacheBySource(async (src) => {
  const { props } = getImageProps({
    src,
    alt: "",
    width: GALLERY_IMAGE_SIZE,
    height: GALLERY_IMAGE_SIZE,
  });
  const image = document.createElement("img");
  image.src = props.src;
  await image.decode();

  return image;
});

/** Resolves to an object URL: iOS ignores `preload` on a video element. */
export const loadGalleryVideoUrl = cacheBySource(async (src) => {
  const response = await fetch(src);
  if (!response.ok) throw new Error(`Failed to load ${src}`);

  return URL.createObjectURL(await response.blob());
});

export const preloadGalleryItem = async ({
  src,
  type,
}: GalleryItem): Promise<void> => {
  const load = type === "video" ? loadGalleryVideoUrl : loadGalleryImage;
  await load(src).catch(() => undefined);
};
