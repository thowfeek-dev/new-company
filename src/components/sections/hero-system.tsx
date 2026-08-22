"use client";

import { useId, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { useI18n } from "@/components/i18n/locale-provider";

const streams = [
  { from: { x: 50, y: 10 }, to: { x: 50, y: 50 }, delay: 0, color: "var(--brand-teal)" },
  { from: { x: 10, y: 50 }, to: { x: 50, y: 50 }, delay: 0.55, color: "var(--brand-amber)" },
  { from: { x: 90, y: 50 }, to: { x: 50, y: 50 }, delay: 1.1, color: "var(--secondary)" },
  { from: { x: 50, y: 90 }, to: { x: 50, y: 50 }, delay: 1.65, color: "var(--brand-coral)" },
] as const;

type OrbitDef = {
  key: string;
  items: readonly string[];
  radius: number;
  duration: string;
  reverse?: boolean;
  ring: string;
  chip: string;
};

function OrbitRing({ orbit, reduce }: { orbit: OrbitDef; reduce: boolean | null }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 hidden lg:block ${reduce ? "" : orbit.reverse ? "hero-orbit-rev" : "hero-orbit"}`}
      style={{ "--orbit-s": orbit.duration } as CSSProperties}
    >
      {orbit.items.map((label, index) => {
        const angle = (index / orbit.items.length) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + Math.cos(angle) * orbit.radius;
        const top = 50 + Math.sin(angle) * orbit.radius;
        return (
          <span
            key={`${orbit.key}-${label}`}
            className="absolute"
            style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%, -50%)" }}
          >
            <span
              className={`inline-block max-w-[7.5rem] truncate rounded-full border px-2 py-0.5 text-[0.58rem] font-medium leading-tight shadow-sm backdrop-blur-sm ${orbit.chip} ${reduce ? "" : "hero-orbit-label"}`}
              style={{ "--orbit-s": orbit.duration } as CSSProperties}
            >
              {label}
            </span>
          </span>
        );
      })}
    </div>
  );
}

export function HeroSystem() {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const uid = useId().replace(/:/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const diagram = t.hero.diagram;

  const orbits: OrbitDef[] = [
    {
      key: "erp",
      items: diagram.orbits.erp,
      radius: 22,
      duration: "36s",
      ring: "var(--brand-teal)",
      chip: "border-accent/40 bg-accent/15 text-accent",
    },
    {
      key: "website",
      items: diagram.orbits.website,
      radius: 32,
      duration: "48s",
      reverse: true,
      ring: "var(--brand-amber)",
      chip: "border-amber/40 bg-amber/12 text-amber",
    },
    {
      key: "marketing",
      items: diagram.orbits.marketing,
      radius: 41,
      duration: "58s",
      ring: "var(--brand-coral)",
      chip: "border-coral/40 bg-coral/12 text-coral",
    },
    {
      key: "hardware",
      items: diagram.orbits.hardware,
      radius: 49,
      duration: "70s",
      reverse: true,
      ring: "var(--secondary)",
      chip: "border-secondary/40 bg-secondary/12 text-secondary",
    },
  ];

  const nodes = [
    {
      key: "erp",
      label: diagram.erp,
      className: "top-0 left-1/2 -translate-x-1/2",
      tone: "border-accent/50 bg-accent text-accent-foreground",
    },
    {
      key: "web",
      label: diagram.websites,
      className: "top-1/2 start-0 -translate-y-1/2",
      tone: "border-amber/50 bg-amber text-white",
    },
    {
      key: "hw",
      label: diagram.hardware,
      className: "top-1/2 end-0 -translate-y-1/2",
      tone: "border-secondary/50 bg-secondary text-secondary-foreground",
    },
    {
      key: "dm",
      label: diagram.marketing,
      className: "bottom-0 left-1/2 -translate-x-1/2",
      tone: "border-coral/50 bg-coral text-white",
    },
  ] as const;

  const onMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -9, y: px * 11 });
  };

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-lg select-none [perspective:1200px] lg:max-w-none"
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      aria-hidden
    >
      <div
        className="absolute inset-0 origin-center transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: reduce ? undefined : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <div className="hero-grid-mask pointer-events-none absolute inset-[6%] rounded-full" />
        <div className="pointer-events-none absolute inset-[4%] rounded-full bg-[radial-gradient(circle_at_center,var(--surface-glow),transparent_62%)]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2">
          <div className="hero-glow h-full w-full rounded-full bg-[var(--surface-glow)] blur-2xl" />
        </div>

        <div className="absolute inset-[8%]">
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`${uid}-beam`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--brand-teal)" stopOpacity="0.9" />
                <stop offset="35%" stopColor="var(--brand-amber)" stopOpacity="0.75" />
                <stop offset="70%" stopColor="var(--secondary)" stopOpacity="0.8" />
                <stop offset="100%" stopColor="var(--brand-coral)" stopOpacity="0.8" />
              </linearGradient>
              <radialGradient id={`${uid}-core`} cx="50%" cy="42%" r="50%">
                <stop offset="0%" stopColor="var(--brand-teal-bright)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--brand-teal)" stopOpacity="0.05" />
              </radialGradient>
            </defs>

            {orbits.map((orbit) => (
              <g
                key={`ring-${orbit.key}`}
                className={reduce ? undefined : orbit.reverse ? "hero-spin-ccw" : "hero-spin"}
                style={{ transformOrigin: "50px 50px" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r={orbit.radius}
                  fill="none"
                  stroke={orbit.ring}
                  strokeOpacity="0.38"
                  strokeWidth="0.32"
                  strokeDasharray={orbit.reverse ? "1.2 1.8" : "2.2 2.6"}
                />
              </g>
            ))}

            <circle cx="50" cy="50" r="12" fill={`url(#${uid}-core)`} />

            {streams.map((stream) => (
              <line
                key={`${stream.from.x}-${stream.from.y}`}
                x1={stream.from.x}
                y1={stream.from.y}
                x2={stream.to.x}
                y2={stream.to.y}
                stroke={`url(#${uid}-beam)`}
                strokeWidth="0.5"
                strokeOpacity="0.7"
              />
            ))}

            {!reduce
              ? streams.flatMap((stream, index) =>
                  [0, 1].map((copy) => (
                    <motion.circle
                      key={`p-${index}-${copy}`}
                      r="0.9"
                      fill={stream.color}
                      initial={{ cx: stream.from.x, cy: stream.from.y, opacity: 0 }}
                      animate={{
                        cx: [stream.from.x, stream.to.x],
                        cy: [stream.from.y, stream.to.y],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 2.6,
                        delay: stream.delay + copy * 1.3,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )),
                )
              : null}

            <g className={reduce ? undefined : "hero-scan"} style={{ transformOrigin: "50px 50px" }}>
              <path d="M50 50 L50 8 A42 42 0 0 1 72 14 Z" fill="var(--brand-teal)" fillOpacity="0.08" />
            </g>
          </svg>

          {orbits.map((orbit) => (
            <OrbitRing key={orbit.key} orbit={orbit} reduce={reduce} />
          ))}

          <div className="absolute left-1/2 top-1/2 z-10 w-[6.4rem] -translate-x-1/2 -translate-y-1/2 sm:w-[7.25rem]">
            <div className={reduce ? undefined : "hero-float"}>
              <div className="relative flex aspect-square flex-col items-center justify-center rounded-full border border-accent/40 bg-background-elevated/92 shadow-[0_0_40px_var(--surface-glow)] backdrop-blur-md">
                <span className="font-display text-xl font-bold tracking-tight text-accent sm:text-2xl">{diagram.ai}</span>
                <span className="mt-0.5 max-w-[5.8rem] text-center text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted sm:text-[0.65rem]">
                  {diagram.core}
                </span>
              </div>
            </div>
          </div>
        </div>

        {nodes.map((node) => (
          <div
            key={node.key}
            className={`absolute z-10 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-center text-[0.65rem] font-semibold leading-none shadow-md sm:text-xs ${node.className} ${node.tone}`}
          >
            {node.label}
          </div>
        ))}
      </div>
    </div>
  );
}
