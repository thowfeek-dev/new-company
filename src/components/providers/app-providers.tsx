"use client";

import { ThemeProvider } from "@/components/theme/theme-provider";
import { SmoothScroll } from "@/components/animation/smooth-scroll";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SmoothScroll>{children}</SmoothScroll>
    </ThemeProvider>
  );
}
