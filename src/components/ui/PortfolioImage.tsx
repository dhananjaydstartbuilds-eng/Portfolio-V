import Image from "next/image";
import type { ProjectImage } from "@/data/portfolio";

type Props = {
  image: ProjectImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
  onLoad?: () => void;
};

export function PortfolioImage({
  image,
  className,
  priority,
  sizes,
  fill,
  onLoad,
}: Props) {
  if (fill) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        fill
        className={className}
        priority={priority}
        sizes={sizes}
        onLoad={onLoad}
      />
    );
  }
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      className={className}
      priority={priority}
      sizes={sizes}
      onLoad={onLoad}
    />
  );
}
