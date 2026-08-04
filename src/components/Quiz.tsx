"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const questions = [
  {
    id: 1,
    source: "pyq",
    sourceLabel: "PYQ — TSLPRB 2018",
    text: "Which river is known as the 'Ganga of the South' and is the largest river in Peninsular India?",
    options: ["Krishna", "Godavari", "Kaveri", "Narmada"],
    correct: 1,
    explanation:
      "Godavari — 1465 km long. Originates at Nasik, Maharashtra. Called 'Dakshina Ganga' (South Ganga). Largest Peninsular river. Its basin spans 7 states and drains into the Bay of Bengal.",
  },
  {
    id: 2,
    source: "pyq",
    sourceLabel: "PYQ — TSLPRB SI 2016",
    text: "Nagarjuna Sagar Dam is built across which river?",
    options: ["Godavari", "Krishna", "Tungabhadra", "Manjeera"],
    correct: 1,
    explanation:
      "Krishna river. Built at Nalgonda-Palnadu border, completed 1967. One of the world's largest masonry dams. Capacity 312 TMC. Joint project between Telangana and Andhra Pradesh.",
  },
  {
    id: 3,
    source: "practice",
    sourceLabel: "Practice — Model Q",
    text: "Kaleshwaram Lift Irrigation Scheme (KLIS) pumps water from which barrage on the Godavari river?",
    options: ["Jurala Barrage", "Srisailam Barrage", "Medigadda Barrage", "Singur Barrage"],
    correct: 2,
    explanation:
      "Medigadda Barrage (also called Laxmi Barrage) — Jayashankar Bhupalpally district, at TS-Maharashtra border. KLIS is the world's largest multi-stage lift irrigation project covering 45 lakh acres.",
  },
  {
    id: 4,
    source: "practice",
    sourceLabel: "Practice — Model Q",
    text: "Which two Peninsular rivers flow westward into the Arabian Sea through rift valleys — unusual among major Peninsular rivers?",
    options: ["Godavari and Krishna", "Narmada and Tapi", "Mahanadi and Kaveri", "Sabarmati and Luni"],
    correct: 1,
    explanation:
      "Narmada and Tapi both flow west through rift valleys (tectonic faults). All other major Peninsular rivers (Godavari, Krishna, Mahanadi, Kaveri) flow eastward into the Bay of Bengal.",
  },
  {
    id: 5,
    source: "practice",
    sourceLabel: "Practice — Model Q",
    text: "Hussain Sagar lake in Hyderabad (built 1562 by Ibrahim Quli Qutb Shah) lies on which river?",
    options: ["Manjeera", "Godavari", "Musi", "Krishna"],
    correct: 2,
    explanation:
      "Musi river. Hussain Sagar is a tributary lake of the Musi. Famous for the Rock of Gibraltar Buddha (18 m tall monolithic statue). Historically divided Hyderabad and Secunderabad.",
  },
];

export function Quiz() {
  const [answered, setAnswered] = useState<Record<number, number | null>>({});
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [score, setScore] = useState({ correct: 0, attempted: 0 });

  const handleOption = (qId: number, optIdx: number, correct: number) => {
    if (answered[qId] !== undefined || revealed[qId]) return;
    const isCorrect = optIdx === correct;
    setAnswered((prev) => ({ ...prev, [qId]: optIdx }));
    setRevealed((prev) => ({ ...prev, [qId]: true }));
    setScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      attempted: prev.attempted + 1,
    }));
  };

  const handleReveal = (qId: number, correct: number) => {
    if (revealed[qId]) return;
    setRevealed((prev) => ({ ...prev, [qId]: true }));
    setAnswered((prev) => ({ ...prev, [qId]: null })); // null = revealed without selecting
    setScore((prev) => ({ ...prev, attempted: prev.attempted + 1 }));
  };

  const reset = () => {
    setAnswered({});
    setRevealed({});
    setScore({ correct: 0, attempted: 0 });
  };

  const progress = (score.attempted / questions.length) * 100;

  return (
    <div>
      {/* Score header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="dbl-bezel mb-6"
      >
        <div
          className="dbl-bezel-inner flex flex-wrap items-center justify-between gap-4 p-5"
          style={{ background: "linear-gradient(135deg, var(--amber-bg) 0%, var(--green-bg) 100%)" }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "var(--text-primary)",
                marginBottom: "4px",
              }}
            >
              Test Your Knowledge
            </h2>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)" }}>
              2 real TSLPRB PYQs + 3 model practice questions.
            </p>
          </div>
          <div className="text-right">
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "2rem",
                fontWeight: 700,
                color: "var(--amber-dk)",
                lineHeight: 1,
              }}
            >
              {score.correct} / {score.attempted}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.65rem",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              Correct / Attempted
            </div>
          </div>
        </div>
      </motion.div>

      {/* Progress bar */}
      <div
        className="mb-6 h-1.5 overflow-hidden rounded-full"
        style={{ background: "var(--border)" }}
      >
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
          className="h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, var(--amber), var(--green))",
          }}
        />
      </div>

      {/* Questions */}
      <div className="flex flex-col gap-4">
        {questions.map((q, qi) => {
          const userAns = answered[q.id];
          const isRevealed = revealed[q.id];

          return (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: qi * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="dbl-bezel"
            >
              <div className="dbl-bezel-inner p-5">
                {/* Meta */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="mono text-[0.68rem] font-semibold"
                    style={{
                      background: "var(--bg-alt)",
                      color: "var(--text-muted)",
                      padding: "2px 7px",
                      borderRadius: "5px",
                    }}
                  >
                    Q{q.id}
                  </span>
                  <span
                    className={`tag ${q.source === "pyq" ? "tag-amber" : "tag-green"}`}
                  >
                    {q.sourceLabel}
                  </span>
                </div>

                {/* Question text */}
                <p
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: "var(--text-primary)",
                    lineHeight: 1.55,
                    marginBottom: "1rem",
                  }}
                >
                  {q.text}
                </p>

                {/* Options grid */}
                <div className="mb-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt, idx) => {
                    const letters = ["A", "B", "C", "D"];
                    const isCorrect = idx === q.correct;
                    const isSelected = userAns === idx;
                    const showResult = isRevealed;

                    let btnBg = "var(--bg)";
                    let btnBorder = "var(--border)";
                    let btnColor = "var(--text-secondary)";
                    let letterBg = "var(--bg-alt)";
                    let letterColor = "var(--text-muted)";

                    if (showResult && isCorrect) {
                      btnBg = "var(--green-bg)";
                      btnBorder = "var(--green)";
                      btnColor = "var(--green-dk)";
                      letterBg = "var(--green)";
                      letterColor = "#fff";
                    } else if (showResult && isSelected && !isCorrect) {
                      btnBg = "var(--red-lt)";
                      btnBorder = "var(--red)";
                      btnColor = "var(--red)";
                      letterBg = "var(--red)";
                      letterColor = "#fff";
                    }

                    return (
                      <motion.button
                        key={idx}
                        disabled={isRevealed}
                        onClick={() => handleOption(q.id, idx, q.correct)}
                        whileHover={!isRevealed ? { scale: 1.01, y: -1 } : {}}
                        whileTap={!isRevealed ? { scale: 0.98 } : {}}
                        transition={{ type: "spring", stiffness: 400, damping: 28 }}
                        className="flex items-center gap-2.5 rounded-lg p-3 text-left"
                        style={{
                          background: btnBg,
                          border: `1.5px solid ${btnBorder}`,
                          color: btnColor,
                          cursor: isRevealed ? "default" : "pointer",
                          fontSize: "0.87rem",
                          fontFamily: "var(--font-body)",
                          transition: `background ${200}ms, border-color ${200}ms, color ${200}ms`,
                        }}
                      >
                        <span
                          className="mono flex shrink-0 items-center justify-center rounded-md text-[0.68rem] font-600"
                          style={{
                            width: 22,
                            height: 22,
                            background: letterBg,
                            color: letterColor,
                            transition: `background ${200}ms, color ${200}ms`,
                          }}
                        >
                          {letters[idx]}
                        </span>
                        {opt}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Reveal button */}
                {!isRevealed && (
                  <button
                    onClick={() => handleReveal(q.id, q.correct)}
                    className="mono mt-1 rounded-md px-3 py-1.5 text-[0.75rem] font-medium transition-colors"
                    style={{
                      color: "var(--amber-dk)",
                      background: "transparent",
                      border: "1.5px solid var(--amber)",
                      cursor: "pointer",
                    }}
                  >
                    Show Answer
                  </button>
                )}

                {/* Explanation */}
                <AnimatePresence>
                  {isRevealed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="hl-block hl-green mt-3 overflow-hidden"
                    >
                      <p style={{ fontSize: "0.84rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>
                        <strong style={{ color: "var(--green-dk)" }}>
                          {String.fromCharCode(65 + q.correct)} — {q.options[q.correct]}.&nbsp;
                        </strong>
                        {q.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Reset */}
      <div className="mt-6 flex gap-3">
        <motion.button
          onClick={reset}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "0.87rem",
            fontWeight: 600,
            padding: "10px 24px",
            borderRadius: "var(--r-sm)",
            border: "none",
            cursor: "pointer",
            background: "var(--amber)",
            color: "#fff",
            boxShadow: "0 4px 16px var(--amber-glow)",
          }}
        >
          Reset Quiz
        </motion.button>
      </div>
    </div>
  );
}
