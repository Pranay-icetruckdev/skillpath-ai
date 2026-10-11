"use client";

import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Clock,
  Check,
  Lock,
  ExternalLink,
  BookOpen,
  Video,
  Code,
  FileText,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

const resourceIcons = {
  docs: FileText,
  video: Video,
  tutorial: Code,
  exercise: BookOpen,
};

export default function NodeDetailPanel({ node, stage, onClose }) {
  if (!node) return null;

  const isCompleted = node.status === "completed";
  const isLocked = node.status === "locked";

  return (
    <AnimatePresence>
      {node && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-[var(--bg-secondary)] border-l border-[var(--border-subtle)] z-50 overflow-y-auto"
          >
            <div className="p-6 lg:p-8">
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex-1">
                  <div className="text-xs font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-2">
                    {stage?.name} · Stage {stage?.order}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {node.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-[var(--radius-md)] hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Time estimate */}
              <div className="flex items-center gap-2 mb-6 text-sm text-[var(--text-secondary)]">
                <Clock className="w-4 h-4" />
                Estimated time: {formatTime(node.estimatedMinutes)}
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">
                  Description
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {node.description}
                </p>
              </div>

              {/* Prerequisites */}
              {node.prerequisites.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                    Prerequisites
                  </h3>
                  <div className="space-y-2">
                    {node.prerequisites.map((prereqId) => (
                      <div
                        key={prereqId}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Check className="w-3.5 h-3.5 text-[var(--node-completed)]" />
                        <span className="text-[var(--text-secondary)]">
                          {prereqId.replace("node-", "Prerequisite #")}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Resources */}
              {node.resources.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                    Learning Resources
                  </h3>
                  <div className="space-y-2">
                    {node.resources.map((resource, i) => {
                      const Icon = resourceIcons[resource.type] || FileText;
                      return (
                        <a
                          key={i}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-3 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] transition-all group"
                        >
                          <Icon className="w-4 h-4 text-[var(--text-tertiary)] flex-shrink-0" />
                          <span className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] flex-1 transition-colors">
                            {resource.title}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Practice */}
              {node.practice && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-2">
                    Practice
                  </h3>
                  <div className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
                    <p className="text-sm text-[var(--text-secondary)]">
                      {node.practice}
                    </p>
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="sticky bottom-0 pt-4 pb-2 bg-[var(--bg-secondary)]">
                {isCompleted ? (
                  <Button variant="success" size="lg" className="w-full" disabled>
                    <Check className="w-4 h-4" />
                    Completed
                  </Button>
                ) : isLocked ? (
                  <Button variant="secondary" size="lg" className="w-full" disabled>
                    <Lock className="w-4 h-4" />
                    Complete prerequisites to unlock
                  </Button>
                ) : (
                  <Button size="lg" className="w-full">
                    Start Learning
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
