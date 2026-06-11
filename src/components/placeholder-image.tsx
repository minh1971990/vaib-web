import Image from "next/image";

const PLACEHOLDER_SRC = "/homepage-bg.jpeg";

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
      src={PLACEHOLDER_SRC}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
