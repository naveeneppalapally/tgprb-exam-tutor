"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Reveal({ children, delay = 0, className = "", style }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1], // --ease-out spring
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface StaggerListProps {
  children?: React.ReactNode[];
  items?: React.ReactNode[];
  className?: string;
  itemClassName?: string;
  staggerDelay?: number;
}

export function StaggerList({
  children,
  items,
  className = "",
  itemClassName = "",
  staggerDelay = 0.07,
}: StaggerListProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const list = items || children || [];

  return (
    <div ref={ref} className={className}>
      {list.map((child, i) => (
        <motion.div
          key={i}
          className={itemClassName}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.45,
            delay: i * staggerDelay,
            ease: [0.32, 0.72, 0, 1],
          }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
