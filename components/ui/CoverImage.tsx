import Image from "next/image";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/lib/types";

type CoverImageProps = {
  image: ImageAsset;
  sizes: string;
  className?: string;
  /** Above-the-fold image (LCP): loads eagerly with high priority. */
  priority?: boolean;
  /** Purely decorative background: hidden from assistive technology. */
  decorative?: boolean;
};

/** Fills its positioned parent. The crop follows `image.objectPosition` from the data layer. */
export function CoverImage({ image, sizes, className, priority = false, decorative = false }: CoverImageProps) {
  return (
    <Image
      src={image.src}
      alt={decorative ? "" : image.alt}
      fill
      sizes={sizes}
      className={cn("object-cover", className)}
      style={image.objectPosition ? { objectPosition: image.objectPosition } : undefined}
      {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
    />
  );
}
