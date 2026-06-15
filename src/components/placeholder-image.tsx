import Image from "next/image";
import { siteMedia } from "@/config/media";

type PlaceholderImageProps = {
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function PlaceholderImage({
  alt = "",
  className = "object-cover",
  sizes = "100vw",
  priority = false,
}: PlaceholderImageProps) {
  return (
    <Image
      src={siteMedia.homepage.hero}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
