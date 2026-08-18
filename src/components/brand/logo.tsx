"use client";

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
    <svg
      viewBox="0 0 32 32"
      className={cn("h-8 w-8", className)}
      aria-hidden
    >
      <rect width="32" height="32" rx="8" fill="currentColor" className="text-secondary" />
      <path
        d="M9 21.5V10.5h4.2c2.7 0 4.4 1.55 4.4 3.85 0 1.45-.75 2.6-2.05 3.2L20.9 21.5h-3.15l-4.7-3.85H12.2V21.5H9Zm3.2-6.35h1.05c1.2 0 1.95-.65 1.95-1.7s-.75-1.7-1.95-1.7H12.2v3.4Z"
        fill="var(--background-elevated)"
      />
      <circle cx="23.2" cy="10.8" r="1.55" fill="var(--accent)" />
    </svg>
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
