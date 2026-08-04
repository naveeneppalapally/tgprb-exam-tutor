"use client";

import { motion } from "motion/react";

interface NavProps {
  active: string;
  onNav: (part: string) => void;
}

const tabs = [
  { id: "intro",  label: "01 · Introduction" },
  { id: "theory", label: "02 · Deep Dive" },
  { id: "visual", label: "03 · Visual Map" },
  { id: "data",   label: "04 · Data Tables" },
  { id: "memory", label: "05 · Memory Hacks" },
  { id: "quiz",   label: "06 · Quiz" },
];

export function Nav({ active, onNav }: NavProps) {
  return (
    <nav
      className="sticky top-4 z-50 mx-auto max-w-5xl px-4"
      role="navigation"
      aria-label="Module sections"
    >
      <div
        className="glass-island flex items-center gap-1 overflow-x-auto rounded-full px-3 py-2 scrollbar-hide"
        style={{ scrollbarWidth: "none" }}
      >
        {/* Brand mark */}
        <span
          className="mr-2 shrink-0 font-mono text-[0.65rem] font-700 tracking-widest uppercase"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--amber-dk)",
            letterSpacing: "0.14em",
          }}
        >
          TGPRB
        </span>
        <span
          className="mr-3 h-4 shrink-0"
          style={{ width: "1px", background: "var(--border)" }}
        />

        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => onNav(tab.id)}
              className="relative shrink-0 rounded-full px-4 py-1.5 text-[0.78rem] font-medium outline-none transition-colors"
              style={{
                fontFamily: "var(--font-body)",
                color: isActive ? "var(--amber-dk)" : "var(--text-muted)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
              whileTap={{ scale: 0.96 }}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "var(--amber-bg)",
                    border: "1.5px solid #fde68a",
                  }}
                  transition={{ type: "spring", stiffness: 340, damping: 32 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}
