"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Lock,
  ExternalLink,
  Video,
  Code,
  FileText,
  Diamond,
  GraduationCap,
  Lightbulb,
  Dumbbell,
  Trophy,
} from "lucide-react";
import { Icon } from "@/components/ui/EditorialIcons";
import Button from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

const resourceIcons = {
  docs: FileText,
  video: Video,
  tutorial: Code,
  exercise: Icon.Book,
};

export default function NodeDetailPanel({
  node,
  stage,
  roadmapId,
  onClose,
  onMarkComplete,
}) {
  const [checkedChecklist, setCheckedChecklist] = useState({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClose) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!node) return null;

  const isCompleted = node.status === "completed";
  const isLocked = node.status === "locked";
  const levelNum = node.levelNumber || node.order || 1;
  const completedChecks = Object.values(checkedChecklist).filter(Boolean).length;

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
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-[2px] z-40"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={node.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[520px] bg-[#121418] border-l border-[#262930] z-50 overflow-y-auto flex flex-col justify-between"
          >
            {/* Top hairline accent */}
            <div className="sticky top-0 z-10 h-[2px] w-full bg-[#E05A3A] flex-shrink-0" />

            <div className="p-6 lg:p-8 flex-1">
              {/* Top Bar: Level Badge & Stage */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-1 rounded-[4px] font-mono-tech text-[11px] font-medium uppercase tracking-[0.1em] bg-[#E05A3A]/12 border border-[#E05A3A]/30 text-[#E05A3A]">
                    Level {levelNum}
                  </span>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#6C6A65]">
                    {stage?.name || node.stageName || `Stage ${stage?.order || 1}`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="p-1.5 rounded-[4px] text-[#6C6A65] hover:text-[#F2F0EA] hover:bg-[#1C1F24] border border-transparent hover:border-[#262930] transition-colors cursor-pointer flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-semibold tracking-tight text-[#F2F0EA] mb-4 leading-snug">
                {node.title}
              </h2>

              {/* Meta Pills Row */}
              <div className="flex flex-wrap items-center gap-2 mb-7">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#15171A] border border-[#262930] font-mono-tech text-[11px] text-[#9B9993]">
                  <Icon.Clock className="w-3.5 h-3.5 text-[#6C6A65]" />
                  Est. {formatTime(node.estimatedMinutes)}
                </span>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#15171A] border border-[#262930] font-mono-tech text-[11px] text-[#9B9993]">
                  {node.type === "final" ? (
                    <>
                      <Trophy className="w-3.5 h-3.5 text-[#E05A3A]" strokeWidth={1.6} />
                      <span className="text-[#F2F0EA]">Capstone Project</span>
                    </>
                  ) : node.type === "milestone" ? (
                    <>
                      <Diamond className="w-3.5 h-3.5 text-[#E05A3A]" strokeWidth={1.6} />
                      <span className="text-[#F2F0EA]">Stage Milestone</span>
                    </>
                  ) : (
                    <>
                      <Icon.Book className="w-3.5 h-3.5 text-[#6C6A65]" />
                      <span>Core Lesson</span>
                    </>
                  )}
                </span>

                {isCompleted && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] font-mono-tech text-[11px] bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981]">
                    <Icon.Check className="w-3 h-3" />
                    Completed
                  </span>
                )}
                {node.status === "current" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] font-mono-tech text-[11px] bg-[#E05A3A]/12 border border-[#E05A3A]/30 text-[#E05A3A]">
                    <span className="w-1.5 h-1.5 rounded-[1px] bg-[#E05A3A]" />
                    In Progress
                  </span>
                )}
              </div>

              {/* Context Tip Callout — crisp vermilion left hairline */}
              {node.contextTip && (
                <div className="mb-7 p-4 rounded-r-md bg-[#15171A] border border-[#262930] border-l-2 border-l-[#E05A3A]">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#E05A3A] mb-1.5">
                    <Lightbulb className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Personalized Insight</span>
                  </div>
                  <p className="text-[13px] text-[#9B9993] leading-relaxed">
                    {node.contextTip}
                  </p>
                </div>
              )}

              {/* Overview */}
              {node.description && (
                <section className="mb-7">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-2.5 flex items-center gap-2">
                    <Icon.Book className="w-3.5 h-3.5 text-[#9B9993]" />
                    Overview
                  </h3>
                  <p className="text-[13.5px] text-[#9B9993] leading-relaxed">
                    {node.description}
                  </p>
                </section>
              )}

              {/* What You'll Learn */}
              {Array.isArray(node.whatToLearn) && node.whatToLearn.length > 0 && (
                <section className="mb-7">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-3 flex items-center gap-2">
                    <Icon.Layers className="w-3.5 h-3.5 text-[#9B9993]" />
                    What You&apos;ll Learn
                  </h3>
                  <div className="space-y-2">
                    {node.whatToLearn.map((concept, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 px-3.5 py-2.5 rounded-md bg-[#15171A] border border-[#262930]"
                      >
                        <span className="font-mono-tech text-[10px] text-[#6C6A65] mt-0.5 tabular-nums flex-shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[13px] text-[#F2F0EA] leading-relaxed">
                          {concept}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Curated Learning Resources */}
              {Array.isArray(node.resources) && node.resources.length > 0 && (
                <section className="mb-7">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-3 flex items-center gap-2">
                    <GraduationCap className="w-3.5 h-3.5 text-[#9B9993]" strokeWidth={1.6} />
                    Curated Learning Resources
                  </h3>
                  <div className="space-y-2">
                    {node.resources.map((resource, i) => {
                      const ResourceIcon = resourceIcons[resource.type] || FileText;
                      return (
                        <a
                          key={i}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3.5 rounded-md bg-[#15171A] border border-[#262930] hover:border-[#363A44] hover:bg-[#1C1F24] transition-colors group"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <ResourceIcon className="w-4 h-4 text-[#E05A3A] flex-shrink-0" />
                              <span className="text-[13px] font-medium text-[#F2F0EA] group-hover:text-[#E05A3A] transition-colors truncate">
                                {resource.title}
                              </span>
                            </div>
                            <ExternalLink
                              className="w-3.5 h-3.5 text-[#6C6A65] group-hover:text-[#F2F0EA] transition-colors flex-shrink-0"
                              strokeWidth={1.6}
                            />
                          </div>
                          {resource.description && (
                            <p className="text-[12px] text-[#9B9993] pl-[26px] leading-relaxed">
                              {resource.description}
                            </p>
                          )}
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Practice Challenge */}
              {node.practice && (
                <section className="mb-7">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-3 flex items-center gap-2">
                    <Dumbbell className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={1.6} />
                    What to Practice
                  </h3>
                  <div className="p-4 rounded-r-md bg-[#15171A] border border-[#262930] border-l-2 border-l-[#10B981]">
                    <p className="text-[13px] text-[#9B9993] leading-relaxed">
                      {node.practice}
                    </p>
                  </div>
                </section>
              )}

              {/* Mastery Checklist */}
              {Array.isArray(node.checklist) && node.checklist.length > 0 && (
                <section className="mb-7">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Icon.Target className="w-3.5 h-3.5 text-[#9B9993]" />
                      Mastery Checklist
                    </span>
                    <span className="tabular-nums text-[#9B9993]">
                      {completedChecks} / {node.checklist.length} done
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
                          className="w-full flex items-start gap-3 px-3.5 py-2.5 rounded-md bg-[#15171A] border border-[#262930] hover:border-[#363A44] transition-colors text-left cursor-pointer group"
                        >
                          <span
                            className={`w-4 h-4 rounded-[3px] border mt-0.5 flex items-center justify-center flex-shrink-0 transition-colors ${
                              isDone
                                ? "bg-[#10B981] border-[#10B981] text-[#0E0F11]"
                                : "bg-[#0E0F11] border-[#363A44] group-hover:border-[#9B9993]"
                            }`}
                          >
                            {isDone && <Icon.Check className="w-3 h-3" />}
                          </span>
                          <span
                            className={`text-[13px] leading-relaxed transition-colors ${
                              isDone
                                ? "line-through text-[#6C6A65]"
                                : "text-[#F2F0EA]"
                            }`}
                          >
                            {task}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Prerequisites */}
              {Array.isArray(node.prerequisites) && node.prerequisites.length > 0 && (
                <section className="mb-4">
                  <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-2.5">
                    Prerequisites
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {node.prerequisites.map((prereqId) => (
                      <div
                        key={prereqId}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-[#15171A] border border-[#262930] font-mono-tech text-[11px] text-[#9B9993]"
                      >
                        <Icon.Check className="w-3 h-3 text-[#10B981]" />
                        <span>{prereqId.replace("node-", "Level #")}</span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Bottom Sticky Action Bar */}
            <div className="sticky bottom-0 p-5 bg-[#121418] border-t border-[#262930] space-y-2.5">
              {roadmapId && (
                <Link
                  href={`/dashboard/mentor?roadmapId=${encodeURIComponent(roadmapId)}&nodeId=${encodeURIComponent(node.id)}`}
                  className="block"
                >
                  <Button variant="secondary" size="md" className="w-full">
                    <Icon.Mentor className="w-4 h-4 text-[#E05A3A]" />
                    Ask AI Mentor about this level
                  </Button>
                </Link>
              )}
              {isCompleted ? (
                <Button variant="success" size="lg" className="w-full" disabled>
                  <Icon.Check className="w-4 h-4" />
                  Level Completed
                </Button>
              ) : isLocked ? (
                <Button variant="secondary" size="lg" className="w-full" disabled>
                  <Lock className="w-4 h-4" strokeWidth={1.6} />
                  Complete Prerequisites to Unlock
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    if (onMarkComplete) onMarkComplete(node.id);
                    if (onClose) onClose();
                  }}
                >
                  <Icon.Check className="w-4 h-4" />
                  Mark Level Completed & Unlock Next
                </Button>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
