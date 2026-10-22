"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import ProgressBar from "@/components/ui/ProgressBar";
import { calcProgress } from "@/lib/utils";

export default function RoadmapCard({ roadmap, index = 0 }) {
  const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
  const completedCount =
    nodes.length > 0
      ? nodes.filter((n) => n.status === "completed").length
      : roadmap.completedCount || 0;
  const totalCount =
    roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
  const progress = calcProgress(completedCount, totalCount);

  const accentColors = [
    "var(--accent-primary)",
    "var(--node-completed)",
    "var(--node-milestone)",
    "var(--accent-secondary)",
  ];
  const accent = accentColors[index % accentColors.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link href={`/roadmap/${roadmap.id}`}>
        <div className="group rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden transition-all duration-300 hover:border-[var(--border-medium)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 cursor-pointer">
          {/* Color accent bar */}
          <div className="h-[3px]" style={{ background: accent }} />

          <div className="p-5">
            {/* Title & Description */}
            <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-1 group-hover:text-[var(--accent-primary)] transition-colors">
              {roadmap.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">
              {roadmap.shortDescription}
            </p>

            {/* Progress */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                {progress}%
              </span>
              <span className="text-xs text-[var(--text-tertiary)]">
                {completedCount} / {totalCount} topics
              </span>
            </div>
            <ProgressBar value={progress} size="sm" />

            {/* Footer */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[var(--border-subtle)]">
              <div className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
                <Clock className="w-3.5 h-3.5" />
                ~{roadmap.estimatedWeeks} weeks
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                Continue
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
