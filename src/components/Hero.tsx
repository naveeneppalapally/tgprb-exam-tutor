"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function Hero() {
  return (
    <section
      aria-label="Module header"
      className="mx-auto max-w-6xl px-5 pb-10 pt-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* ─── Left: copy ─── */}
        <div>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow-pill mb-5 inline-flex">
              <span className="pulse-dot" />
              TGPRB &nbsp;·&nbsp; General Studies
            </span>
          </motion.div>

          {/* Headline — asymmetric sizing */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.1rem, 5vw, 3.4rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "var(--text-primary)",
              marginBottom: "1rem",
            }}
          >
            Drainage System
            <br />
            <em
              style={{
                fontStyle: "italic",
                color: "var(--amber-dk)",
                letterSpacing: "-0.01em",
              }}
            >
              &amp; Water Bodies
            </em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "0.95rem",
              color: "var(--text-secondary)",
              lineHeight: 1.7,
              maxWidth: "44ch",
              marginBottom: "1.5rem",
            }}
          >
            Complete mastery module for Police SI, PC, and all TGPRB exams.
            Every river, dam, basin and dispute you need to own exam day.
          </motion.p>

          {/* Badge row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="flex flex-wrap gap-2"
          >
            {[
              { label: "6 Parts", cls: "tag-amber" },
              { label: "Telangana Focus", cls: "tag-green" },
              { label: "PYQs Included", cls: "tag-blue" },
              { label: "TGPRB Primary", cls: "tag-amber" },
            ].map((b) => (
              <span key={b.label} className={`tag ${b.cls}`}>
                {b.label}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ─── Right: double-bezel image ─── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="dbl-bezel"
        >
          <div className="dbl-bezel-inner">
            <Image
              src="/hero_warm.jpg"
              alt="Study desk with India river maps, Telangana notes, and a brass diya lamp"
              width={1280}
              height={800}
              priority
              className="w-full object-cover"
              style={{ aspectRatio: "16/10", display: "block" }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
