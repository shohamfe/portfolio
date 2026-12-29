import { cn } from "@/lib/cn";
import Image from "next/image";
import type { LightboxMediaProps } from "../types/imageLightbox.types";
import { plainLightboxMedia } from "./imageLightbox.variants";

/** Stands in for the glass canvas when its chunk or WebGL is unavailable. */
const PlainLightboxMedia: React.FC<LightboxMediaProps> = ({
  src,
  alt,
  videoSrc,
  className,
  onClickOutside,
}) => {
  const handleClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget) onClickOutside();
  };

  return (
    <div
      className={cn("flex items-center justify-center", className)}
      onClick={handleClick}
    >
      {videoSrc ? (
        <video
          key={videoSrc}
          src={videoSrc}
          poster={src}
          aria-label={alt}
          autoPlay
          loop
          muted
          playsInline
          className={plainLightboxMedia}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={0}
          height={0}
          sizes="100vw"
          className={plainLightboxMedia}
        />
      )}
    </div>
  );
};

export default PlainLightboxMedia;
