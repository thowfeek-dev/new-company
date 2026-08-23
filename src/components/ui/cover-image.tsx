import Image from "next/image";
import { cn } from "@/lib/utils";

type CoverImageProps = {
  src: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  ratio?: string;
};

export function CoverImage({
  src,
  alt = "",
  className,
  imageClassName,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  ratio = "aspect-[16/10]",
}: CoverImageProps) {
  return (
    <div className={cn("group relative overflow-hidden bg-muted", ratio, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn(
          "object-cover transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] dark:brightness-[0.88]",
          imageClassName,
        )}
      />
    </div>
  );
}
