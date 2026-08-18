"use client";

import * as motion from "motion/react-client";
import { useReducedMotion } from "motion/react";
import { useI18n } from "@/components/i18n/locale-provider";

export function HeroSystem() {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const nodes = [
    { label: t.hero.diagram.erp, x: 50, y: 22, fill: "var(--brand-teal)", text: "#ffffff" },
    { label: t.hero.diagram.websites, x: 18, y: 62, fill: "var(--brand-amber)", text: "#ffffff" },
    { label: t.hero.diagram.marketing, x: 82, y: 62, fill: "var(--brand-coral)", text: "#ffffff" },
  ] as const;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md select-none lg:max-w-none" aria-hidden>
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-teal)" stopOpacity="0.85" />
            <stop offset="50%" stopColor="var(--brand-amber)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="var(--brand-coral)" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="48" r="38" fill="none" stroke="currentColor" className="text-border" strokeWidth="0.4" />
        <circle
          cx="50"
          cy="48"
          r="28"
          fill="none"
          stroke="currentColor"
          className="text-border-strong"
          strokeWidth="0.35"
          strokeDasharray="1.6 1.8"
        />
        <line x1="50" y1="22" x2="18" y2="62" stroke="url(#line)" strokeWidth="0.7" />
        <line x1="50" y1="22" x2="82" y2="62" stroke="url(#line)" strokeWidth="0.7" />
        <line x1="18" y1="62" x2="82" y2="62" stroke="url(#line)" strokeWidth="0.55" />
        {nodes.map((node) => (
          <g key={node.label}>
            <motion.circle
              cx={node.x}
              cy={node.y}
              r={7.2}
              fill={node.fill}
              stroke={node.fill}
              strokeWidth="0.6"
              animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <text
              x={node.x}
              y={node.y + 1.1}
              textAnchor="middle"
              fontSize="3.1"
              fontWeight="650"
              fill={node.text}
            >
              {node.label}
            </text>
          </g>
        ))}
        <g opacity="0.9">
          <rect x="32" y="82" width="36" height="9" rx="2" fill="none" stroke="var(--brand-indigo)" strokeDasharray="1.4 1.2" />
          <text x="50" y="87.8" textAnchor="middle" fontSize="2.6" fill="var(--brand-indigo)">
            {t.hero.diagram.hardware}
          </text>
        </g>
      </svg>
    </div>
  );
}
