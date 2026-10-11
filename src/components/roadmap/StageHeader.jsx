"use client";

import { motion } from "motion/react";

export default function StageHeader({ stage, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.15, duration: 0.4 }}
      className="flex items-center gap-4 py-4"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border"
          style={{
            borderColor: "var(--accent-primary)",
            color: "var(--accent-primary)",
            background: "var(--accent-muted)",
          }}
        >
          {stage.order}
        </div>
        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
            {stage.name}
          </h3>
          <p className="text-xs text-[var(--text-tertiary)]">
            {stage.description}
          </p>
        </div>
      </div>
      <div className="flex-1 h-px bg-[var(--border-subtle)]" />
    </motion.div>
  );
}
