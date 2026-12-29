import { cn } from "@/lib/cn";
import Image from "next/image";
import type { GlassTransitionCanvasProps } from "../types/imageLightbox.types";

/** Stands in for the glass canvas when its chunk or WebGL is unavailable. */
const PlainLightboxImage: React.FC<GlassTransitionCanvasProps> = ({
  src,
  alt,
  className,
}) => {
  return (
    <div className={cn("relative", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="100vw"
        className="object-contain"
      />
    </div>
  );
};

export default PlainLightboxImage;
