"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { formatTime } from "@/lib/utils";

export default function RoadmapSummaryCard({ data, onQuizClick }) {
  if (!data) return null;

  const {
    roadmapId,
    title,
    progressPercent = 0,
    completedLevels = 0,
    totalLevels = 0,
    timeInvestedMinutes = 0,
    currentLevelTitle = "",
    insight = "",
  } = data;

  return (
    <div className="rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] overflow-hidden">
      <div className="h-[3px] bg-[var(--accent-primary)]" />

      <div className="p-6 space-y-4">
        {/* Title & Percentage */}
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
            {title}
          </h3>
          <span className="font-display text-lg font-bold text-emerald-400 flex-shrink-0">
            {progressPercent}% complete
          </span>
        </div>

        {/* Progress Bar */}
        <ProgressBar value={progressPercent} size="md" />

        {/* Single-line summary stats */}
        <p className="text-sm text-[var(--text-secondary)]">
          {completedLevels} of {totalLevels} levels done
          <span className="mx-2 text-[var(--text-tertiary)]">•</span>
          {formatTime(timeInvestedMinutes)} invested
          {currentLevelTitle && (
            <>
              <span className="mx-2 text-[var(--text-tertiary)]">•</span>
              Current: <span className="text-[var(--text-primary)] font-medium">{currentLevelTitle}</span>
            </>
          )}
        </p>

        {/* Concise AI Insight */}
        {insight && (
          <p className="text-sm text-[var(--text-primary)] leading-relaxed">
            {insight}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {roadmapId && (
            <Link href={`/roadmap/${roadmapId}`}>
              <Button size="md">
                Continue Roadmap
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          )}
          {onQuizClick && (
            <Button
              variant="secondary"
              size="md"
              onClick={() => onQuizClick(title, currentLevelTitle)}
            >
              Quiz me on this level
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
