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
  unoptimized?: boolean;
  fit?: "cover" | "contain";
};

export function CoverImage({
  src,
  alt = "",
  className,
  imageClassName,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  ratio = "aspect-[16/10]",
  unoptimized = false,
  fit = "cover",
}: CoverImageProps) {
  const contain = fit === "contain";

  return (
    <div
      className={cn(
        "group relative overflow-hidden",
        contain ? "bg-white" : "bg-muted",
        ratio,
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={unoptimized}
        style={{ objectFit: fit, objectPosition: "center" }}
        className={cn(
          "h-full w-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-[1.04]",
          contain ? "p-5 dark:brightness-100" : "dark:brightness-[0.88]",
          imageClassName,
        )}
      />
    </div>
  );
}
