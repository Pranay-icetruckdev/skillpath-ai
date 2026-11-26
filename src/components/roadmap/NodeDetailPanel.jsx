"use client";

import { useState } from "react";
import Link from "next/link";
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
  Diamond,
  CheckSquare,
  Square,
  GraduationCap,
  Lightbulb,
  Dumbbell,
  Target,
  Trophy,
  BotMessageSquare,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

const resourceIcons = {
  docs: FileText,
  video: Video,
  tutorial: Code,
  exercise: BookOpen,
};

export default function NodeDetailPanel({ node, stage, roadmapId, onClose, onMarkComplete }) {
  const [checkedChecklist, setCheckedChecklist] = useState({});

  if (!node) return null;

  const isCompleted = node.status === "completed";
  const isLocked = node.status === "locked";
  const levelNum = node.levelNumber || node.order || 1;

  const toggleChecklist = (index) => {
    setCheckedChecklist((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[520px] bg-[var(--bg-secondary)] border-l border-[var(--border-subtle)] z-50 overflow-y-auto flex flex-col justify-between"
          >
            <div className="p-6 lg:p-8">
              {/* Top Bar: Level Badge & Stage */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[var(--accent-muted)] border border-[var(--accent-primary)]/40 text-[var(--accent-primary)]">
                    Level {levelNum}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider">
                    {stage?.name || node.stageName || `Stage ${stage?.order || 1}`}
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-[var(--radius-md)] hover:bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  title="Close panel"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Title */}
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-3 leading-snug">
                {node.title}
              </h2>

              {/* Badges row */}
              <div className="flex flex-wrap items-center gap-3 mb-6 text-xs text-[var(--text-secondary)]">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-secondary)]" />
                  <span>Est. {formatTime(node.estimatedMinutes)}</span>
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-[var(--radius-sm)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] capitalize">
                  {node.type === "final" ? (
                    <span className="text-orange-400 font-semibold inline-flex items-center gap-1">
                      <Trophy className="w-3.5 h-3.5" />
                      Capstone Project
                    </span>
                  ) : node.type === "milestone" ? (
                    <span className="text-amber-400 font-semibold inline-flex items-center gap-1">
                      <Diamond className="w-3.5 h-3.5" />
                      Stage Milestone
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      Core Lesson
                    </span>
                  )}
                </div>

                {isCompleted && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 inline-flex items-center gap-1">
                    <Check className="w-3 h-3" />
                    Completed
                  </span>
                )}
                {node.status === "current" && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 text-[var(--accent-primary)]">
                    In Progress
                  </span>
                )}
              </div>

              {/* AI Context Tip (Secondary Profile Context) */}
              {node.contextTip && (
                <div className="mb-6 p-4 rounded-[var(--radius-md)] bg-gradient-to-r from-[var(--accent-primary)]/10 via-[var(--accent-secondary)]/10 to-transparent border border-[var(--accent-primary)]/20">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-secondary)] mb-1">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Personalized Insight for You</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {node.contextTip}
                  </p>
                </div>
              )}

              {/* Overview / Description */}
              <div className="mb-6">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                  Overview
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {node.description}
                </p>
              </div>

              {/* What to Learn */}
              {Array.isArray(node.whatToLearn) && node.whatToLearn.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2.5 flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                    What You&apos;ll Learn
                  </h3>
                  <div className="space-y-2">
                    {node.whatToLearn.map((concept, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-sm p-2.5 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)]/70 border border-[var(--border-subtle)]"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] mt-2 flex-shrink-0" />
                        <span className="text-[var(--text-primary)] text-xs leading-relaxed">
                          {concept}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Learning Resources */}
              {Array.isArray(node.resources) && node.resources.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2.5 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                    Curated Learning Resources
                  </h3>
                  <div className="space-y-2.5">
                    {node.resources.map((resource, i) => {
                      const Icon = resourceIcons[resource.type] || FileText;
                      return (
                        <a
                          key={i}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/50 transition-all group"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4 text-[var(--accent-secondary)] flex-shrink-0" />
                              <span className="text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors line-clamp-1">
                                {resource.title}
                              </span>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors flex-shrink-0 ml-2" />
                          </div>
                          {resource.description && (
                            <p className="text-[11px] text-[var(--text-secondary)] pl-6 leading-relaxed">
                              {resource.description}
                            </p>
                          )}
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* What to Practice */}
              {node.practice && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2 flex items-center gap-1.5">
                    <Dumbbell className="w-3.5 h-3.5 text-emerald-400" />
                    What to Practice
                  </h3>
                  <div className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]">
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {node.practice}
                    </p>
                  </div>
                </div>
              )}

              {/* Mastery Checklist */}
              {Array.isArray(node.checklist) && node.checklist.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-amber-400" />
                      Mastery Checklist
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-tertiary)]">
                      {Object.values(checkedChecklist).filter(Boolean).length} / {node.checklist.length} done
                    </span>
                  </h3>
                  <div className="space-y-2">
                    {node.checklist.map((task, i) => {
                      const isDone = !!checkedChecklist[i];
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => toggleChecklist(i)}
                          className="w-full flex items-start gap-3 p-2.5 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)]/50 border border-[var(--border-subtle)] hover:border-[var(--border-medium)] transition-colors text-left cursor-pointer group"
                        >
                          {isDone ? (
                            <CheckSquare className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)] mt-0.5 flex-shrink-0" />
                          )}
                          <span
                            className={`text-xs leading-relaxed transition-colors ${
                              isDone
                                ? "line-through text-[var(--text-tertiary)]"
                                : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                            }`}
                          >
                            {task}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Prerequisites */}
              {Array.isArray(node.prerequisites) && node.prerequisites.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)] mb-2">
                    Prerequisites
                  </h3>
                  <div className="space-y-1.5">
                    {node.prerequisites.map((prereqId) => (
                      <div
                        key={prereqId}
                        className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{prereqId.replace("node-", "Level #")}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Sticky Action Bar */}
            <div className="sticky bottom-0 p-5 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] shadow-[0_-4px_16px_rgba(0,0,0,0.4)] space-y-2.5">
              {roadmapId && (
                <Link
                  href={`/dashboard/mentor?roadmapId=${encodeURIComponent(roadmapId)}&nodeId=${encodeURIComponent(node.id)}`}
                  className="block"
                >
                  <Button variant="secondary" size="md" className="w-full">
                    <BotMessageSquare className="w-4 h-4 text-[var(--accent-primary)]" />
                    Ask AI Mentor about this level
                  </Button>
                </Link>
              )}
              {isCompleted ? (
                <Button variant="success" size="lg" className="w-full" disabled>
                  <Check className="w-4 h-4 mr-1" />
                  Level Completed
                </Button>
              ) : isLocked ? (
                <Button variant="secondary" size="lg" className="w-full" disabled>
                  <Lock className="w-4 h-4 mr-1" />
                  Complete Prerequisites to Unlock
                </Button>
              ) : (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    if (onMarkComplete) onMarkComplete(node.id);
                    if (onClose) onClose();
                  }}
                >
                  <Check className="w-4 h-4 mr-1" />
                  Mark Level Completed & Unlock Next
                </Button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

