import Image from "next/image";
import { getImage } from "@/lib/content";

interface Props {
  imageId: string;
  sizes: string;
  /** Set for the one image that is largest on first screen. */
  priority?: boolean;
  /** Empty alt for thumbnails beside a headline, which already says it. */
  decorative?: boolean;
  className?: string;
}

export function Photo({ imageId, sizes, priority, decorative, className = "" }: Props) {
  const image = getImage(imageId);
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={decorative ? "" : image.alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={`h-auto w-full bg-surface object-cover ${className}`}
    />
  );
}
