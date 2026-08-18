"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";
import { BrandLogo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
// import { LocaleToggle } from "@/components/i18n/locale-toggle";
import { Button } from "@/components/ui/button";
import { TrackClick } from "@/components/analytics/track-click";
import { useI18n } from "@/components/i18n/locale-provider";
import { resetPageScroll } from "@/components/animation/smooth-scroll";
import { navLinks } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { t, locale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const enterX = locale === "ar" ? 12 : -12;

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

  const activeHref = navLinks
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

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.primary}>
          {navLinks.map((link) => {
            const active = activeHref === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  if (pathname === link.href) resetPageScroll();
                }}
                className={cn(
                  "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  active ? "text-foreground" : "text-muted hover:text-foreground",
                )}
              >
                {t.nav[link.key]}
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

        <div className="hidden items-center gap-2 lg:flex">
          {/* <LocaleToggle /> */}
          <ThemeToggle />
          <TrackClick event="consultation_click" params={{ location: "header" }}>
            <Button asChild size="sm">
              <Link href="/contact">{t.nav.consult}</Link>
            </Button>
          </TrackClick>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          {/* <LocaleToggle /> */}
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <nav className="container-site flex flex-col gap-1 py-6" aria-label={t.nav.mobile}>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: enterX }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={() => {
                      if (pathname === link.href) resetPageScroll();
                    }}
                    className="block rounded-md px-2 py-3 font-display text-2xl font-semibold tracking-tight"
                  >
                    {t.nav[link.key]}
                  </Link>
                </motion.div>
              ))}
              <TrackClick event="consultation_click" params={{ location: "mobile_nav" }}>
                <Button asChild size="lg" className="mt-4 w-full">
                  <Link href="/contact">{t.nav.consult}</Link>
                </Button>
              </TrackClick>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
