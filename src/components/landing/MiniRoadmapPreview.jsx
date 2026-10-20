"use client";

import { motion } from "motion/react";

const previewNodes = [
  { label: "JavaScript", status: "completed" },
  { label: "React", status: "completed" },
  { label: "Next.js", status: "current" },
  { label: "Projects", status: "locked" },
  { label: "Frontend Dev", status: "locked" },
];

export default function MiniRoadmapPreview() {
  return (
    <div className="relative w-full max-w-[240px] mx-auto">
      {previewNodes.map((node, i) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.15, duration: 0.5, ease: "easeOut" }}
          className="flex items-center gap-3 mb-1"
        >
          {/* Connector line */}
          {i > 0 && (
            <div className="absolute w-0.5 h-4 -mt-5 ml-[15px]"
              style={{
                background: node.status === "completed" || previewNodes[i-1].status === "completed"
                  ? "var(--node-completed)"
                  : "var(--border-subtle)",
                opacity: node.status === "locked" ? 0.3 : 0.6,
              }}
            />
          )}

          {/* Node circle */}
          <div
            className="relative flex-shrink-0 w-[32px] h-[32px] rounded-full flex items-center justify-center border-2 transition-all"
            style={{
              background:
                node.status === "completed"
                  ? "var(--node-completed)"
                  : node.status === "current"
                  ? "var(--accent-primary)"
                  : "var(--bg-tertiary)",
              borderColor:
                node.status === "completed"
                  ? "var(--node-completed)"
                  : node.status === "current"
                  ? "var(--accent-primary)"
                  : "var(--border-subtle)",
              boxShadow:
                node.status === "current"
                  ? "0 0 16px var(--node-current-glow)"
                  : "none",
            }}
          >
            {node.status === "completed" && (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M3 7L6 10L11 4"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {node.status === "current" && (
              <div className="w-2.5 h-2.5 rounded-full bg-neutral-950 animate-pulse" />
            )}
            {node.status === "locked" && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
            )}
          </div>

          {/* Label */}
          <span
            className="text-sm font-medium"
            style={{
              color:
                node.status === "completed"
                  ? "var(--node-completed)"
                  : node.status === "current"
                  ? "var(--text-primary)"
                  : "var(--text-tertiary)",
            }}
          >
            {node.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
