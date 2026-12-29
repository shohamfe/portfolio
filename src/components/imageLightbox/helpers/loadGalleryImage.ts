import { getImageProps } from "next/image";
import { GALLERY_IMAGE_SIZE } from "../constants/imageLightbox.constants";

const imagesBySource = new Map<string, Promise<HTMLImageElement>>();

const fetchOptimizedImage = async (src: string): Promise<HTMLImageElement> => {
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
};

/** Each image is fetched once, so opening a preloaded one needs no network. */
export const loadGalleryImage = (src: string): Promise<HTMLImageElement> => {
  const cachedImage = imagesBySource.get(src);
  if (cachedImage) return cachedImage;

  const pendingImage = fetchOptimizedImage(src);
  imagesBySource.set(src, pendingImage);
  pendingImage.catch(() => imagesBySource.delete(src));

  return pendingImage;
};
