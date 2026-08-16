"use client";

import { useEffect } from "react";

/**
 * Lenis is loaded only on fine-pointer desktops after the browser is idle,
 * so it does not compete with first paint / LCP.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let scrollEnd = 0;
    const unlockCursor = () => document.documentElement.classList.remove("is-scrolling");
    const onScroll = () => {
      if (coarse) return;
      document.documentElement.classList.add("is-scrolling");
      window.clearTimeout(scrollEnd);
      scrollEnd = window.setTimeout(unlockCursor, 140);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    if (reduced || coarse) {
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(scrollEnd);
        unlockCursor();
      };
    }

    let destroyed = false;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let frame = 0;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (destroyed) return;

      lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.1,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };

    const ric = window.requestIdleCallback ?? ((cb: IdleRequestCallback) => window.setTimeout(cb, 1200));
    const idleId = ric(() => {
      void start();
    });

    return () => {
      destroyed = true;
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollEnd);
      unlockCursor();
      if ("cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId as number);
      } else {
        clearTimeout(idleId as number);
      }
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
