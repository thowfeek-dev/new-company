"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandLogo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { TrackClick } from "@/components/analytics/track-click";
import { consultationHref, visibleNavLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const consultHref = consultationHref();
  const menuLinks = visibleNavLinks.filter((link) => link.href !== "/");
  const showMobileMenu = menuLinks.length > 0 || Boolean(consultHref);
  const activeHref = visibleNavLinks
    .filter((item) => (item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-[var(--nav-bg)] backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between md:h-[4.5rem]">
        <BrandLogo />

        {menuLinks.length > 0 ? (
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {menuLinks.map((link) => {
              const active = activeHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        ) : null}

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {consultHref ? (
            <TrackClick event="consultation_click" params={{ location: "header" }}>
              <Button asChild size="sm">
                {consultHref.startsWith("/") ? (
                  <Link href={consultHref}>Get Consultation</Link>
                ) : (
                  <a href={consultHref}>Get Consultation</a>
                )}
              </Button>
            </TrackClick>
          ) : null}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          {showMobileMenu ? (
            <Button
              variant="ghost"
              size="icon"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          ) : null}
        </div>
      </div>

      <AnimatePresence>
        {open && showMobileMenu ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <nav className="container-site flex flex-col gap-1 py-6" aria-label="Mobile">
              {menuLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    className="block rounded-md px-2 py-3 font-display text-2xl font-semibold tracking-tight"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {consultHref ? (
                <TrackClick event="consultation_click" params={{ location: "mobile_nav" }}>
                  <Button asChild size="lg" className="mt-4 w-full">
                    {consultHref.startsWith("/") ? (
                      <Link href={consultHref}>Get Consultation</Link>
                    ) : (
                      <a href={consultHref}>Get Consultation</a>
                    )}
                  </Button>
                </TrackClick>
              ) : null}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
