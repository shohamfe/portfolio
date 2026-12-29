export interface GalleryItem {
  src: string;
  alt: string;
  /** Plays in place once `src`, its first frame, has been revealed. */
  videoSrc?: string;
}

export interface ImageGallery {
  items: readonly GalleryItem[];
  openIndex: number | null;
  isOpen: boolean;
  open: (index: number) => void;
  close: () => void;
  next: () => void;
  previous: () => void;
}

export interface ImageGalleryModalProps {
  gallery: ImageGallery;
}

export interface LightboxMediaProps extends GalleryItem {
  className?: string;
  /** Called for a click on the empty space around the fitted media. */
  onClickOutside: () => void;
}
