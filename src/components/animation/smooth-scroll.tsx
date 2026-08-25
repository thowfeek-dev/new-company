"use client";

import { useLayoutEffect, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type LenisInstance = {
  raf: (time: number) => void;
  destroy: () => void;
  resize: () => void;
  stop: () => void;
  start: () => void;
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { offset?: number; immediate?: boolean; force?: boolean },
  ) => void;
};

let lenis: LenisInstance | null = null;
const scrollLocks = new Set<symbol>();
let lockListenersBound = false;
let lastTouchY = 0;

function isPageScrollLocked() {
  return scrollLocks.size > 0;
}

function getPopupScroller() {
  return document.querySelector<HTMLElement>("[data-popup-scroll]");
}

function scrollPopup(deltaX: number, deltaY: number) {
  const scroller = getPopupScroller();
  if (!scroller) return;

  if (scroller instanceof HTMLIFrameElement) {
    try {
      scroller.contentWindow?.scrollBy(deltaX, deltaY);
      return;
    } catch {
      /* fall through */
    }
  }

  scroller.scrollLeft += deltaX;
  scroller.scrollTop += deltaY;
}

function onLockedWheel(event: WheelEvent) {
  if (!isPageScrollLocked()) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  scrollPopup(event.deltaX, event.deltaY);
}

function onLockedTouchStart(event: TouchEvent) {
  lastTouchY = event.touches[0]?.clientY ?? 0;
}

function onLockedTouchMove(event: TouchEvent) {
  if (!isPageScrollLocked()) return;
  const currentY = event.touches[0]?.clientY ?? lastTouchY;
  const deltaY = lastTouchY - currentY;
  lastTouchY = currentY;
  event.preventDefault();
  event.stopImmediatePropagation();
  scrollPopup(0, deltaY);
}

function bindLockListeners() {
  if (lockListenersBound) return;
  window.addEventListener("wheel", onLockedWheel, { passive: false, capture: true });
  window.addEventListener("touchstart", onLockedTouchStart, { passive: true, capture: true });
  window.addEventListener("touchmove", onLockedTouchMove, { passive: false, capture: true });
  lockListenersBound = true;
}

function unbindLockListeners() {
  if (!lockListenersBound) return;
  window.removeEventListener("wheel", onLockedWheel, { capture: true });
  window.removeEventListener("touchstart", onLockedTouchStart, { capture: true });
  window.removeEventListener("touchmove", onLockedTouchMove, { capture: true });
  lockListenersBound = false;
}

function applyPageScrollLock() {
  const locked = isPageScrollLocked();
  const html = document.documentElement;
  const body = document.body;
  html.style.overflow = locked ? "hidden" : "";
  body.style.overflow = locked ? "hidden" : "";
  html.classList.toggle("scroll-locked", locked);
  if (locked) {
    lenis?.stop();
    bindLockListeners();
  } else {
    lenis?.start();
    unbindLockListeners();
  }
}

export function acquirePageScrollLock() {
  const id = Symbol("page-scroll-lock");
  scrollLocks.add(id);
  applyPageScrollLock();
  return () => {
    scrollLocks.delete(id);
    applyPageScrollLock();
  };
}

export function releaseAllPageScrollLocks() {
  scrollLocks.clear();
  applyPageScrollLock();
}

const HEADER_OFFSET = -88;

export function resetPageScroll() {
  const hash = window.location.hash;

  if (hash) {
    const id = decodeURIComponent(hash.slice(1));
    const el = document.getElementById(id);
    if (el) {
      if (lenis) {
        lenis.scrollTo(el, { offset: HEADER_OFFSET, immediate: true, force: true });
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY + HEADER_OFFSET;
        window.scrollTo(0, Math.max(0, top));
      }
      return;
    }
  }

  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Lenis is loaded only on fine-pointer desktops after the browser is idle,
 * so it does not compete with first paint / LCP.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<LenisInstance | null>(null);

  useLayoutEffect(() => {
    resetPageScroll();
    const frame = requestAnimationFrame(resetPageScroll);
    const timer = window.setTimeout(resetPageScroll, 80);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  useEffect(() => {
    releaseAllPageScrollLocks();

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
    let frame = 0;

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (destroyed) return;

      const instance = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        touchMultiplier: 1.1,
        autoResize: true,
      }) as unknown as LenisInstance;

      lenis = instance;
      lenisRef.current = instance;
      instance.resize();
      if (isPageScrollLocked()) instance.stop();

      const resize = () => instance.resize();
      const observer = new ResizeObserver(resize);
      observer.observe(document.documentElement);
      observer.observe(document.body);
      window.addEventListener("load", resize);
      window.addEventListener("orientationchange", resize);

      const raf = (time: number) => {
        instance.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);

      const previousDestroy = instance.destroy.bind(instance);
      instance.destroy = () => {
        observer.disconnect();
        window.removeEventListener("load", resize);
        window.removeEventListener("orientationchange", resize);
        previousDestroy();
      };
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
      lenisRef.current?.destroy();
      if (lenis === lenisRef.current) {
        lenis = null;
      }
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
}
