"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { TrackClick } from "@/components/analytics/track-click";
import { Magnetic } from "@/components/animation/reveal";
import { HeroSystem } from "@/components/sections/hero-system";
import { consultationHref, servicesHref } from "@/config/site";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const reduce = useReducedMotion();
  const consultHref = consultationHref();

  return (
    <section className="relative min-h-[100svh] overflow-hidden mesh-hero">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-[var(--surface-glow)] blur-3xl" />
        <div className="absolute right-10 top-32 h-52 w-52 rounded-full bg-[var(--surface-glow-amber)] blur-3xl" />
        <div className="absolute bottom-8 right-0 h-72 w-72 rounded-full bg-[var(--surface-glow-coral)] blur-3xl" />
      </div>

      <div className="container-site relative grid min-h-[100svh] items-center gap-10 pb-16 pt-28 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 inline-flex rounded-full border border-accent/25 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent"
          >
            For businesses of every size
          </motion.p>

          <h1 className="cursor-default font-display text-[clamp(2.4rem,6.4vw,4.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-balance">
            <span className="sr-only">Technology Solutions Built Around Your Business</span>
            <span aria-hidden className="block overflow-hidden">
              {(reduce ? ["Technology Solutions"] : ["Technology", "Solutions"]).map((word, i) => (
                <motion.span
                  key={word}
                  className="mr-[0.28em] inline-block"
                  initial={reduce ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.08 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span aria-hidden className="mt-1 block overflow-hidden text-muted">
              {(reduce ? ["Built Around Your Business"] : ["Built", "Around", "Your", "Business"]).map((word, i) => (
                <motion.span
                  key={word}
                  className="mr-[0.28em] inline-block"
                  initial={reduce ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.32 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.65 }}
          >
            Practical ERP, websites, and digital marketing for all businesses. We help you connect operations, present
            the company clearly, and reach customers.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.65 }}
          >
            {consultHref ? (
              <Magnetic>
                <TrackClick event="consultation_click" params={{ location: "hero" }}>
                  <Button asChild size="lg">
                    {consultHref.startsWith("/") ? (
                      <Link href={consultHref}>Get Consultation</Link>
                    ) : (
                      <a href={consultHref}>Get Consultation</a>
                    )}
                  </Button>
                </TrackClick>
              </Magnetic>
            ) : null}
            <Button asChild variant="outline" size="lg">
              <Link href={servicesHref()}>Explore Services</Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroSystem />
        </motion.div>
      </div>
    </section>
  );
}
