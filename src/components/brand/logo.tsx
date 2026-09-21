"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { resetPageScroll } from "@/components/animation/smooth-scroll";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

type BrandLogoProps = {
  className?: string;
  markClassName?: string;
};

export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src="/brand/infoniz-globe.png"
      alt=""
      width={256}
      height={256}
      priority
      className={cn("h-10 w-10", className)}
    />
  );
}

export function BrandLogo({ className, markClassName }: BrandLogoProps) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5", className)}
      onClick={() => {
        if (pathname === "/") resetPageScroll();
      }}
    >
      <BrandMark className={markClassName} />
      <span className="font-display text-[0.95rem] font-semibold tracking-tight text-foreground md:text-base">
        {siteConfig.name}
      </span>
    </Link>
  );
}
