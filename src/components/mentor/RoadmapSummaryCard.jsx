"use client";

import Link from "next/link";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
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
    <div className="rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden">
      <div className="h-[2px] bg-[#E05A3A]" />

      <div className="p-5 sm:p-6 space-y-4">
        {/* Title & Completion Percentage */}
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="text-[18px] font-bold tracking-tight text-[#F2F0EA]">
            {title}
          </h3>
          <span className="font-mono-tech text-[12.5px] font-semibold text-[#10B981] shrink-0">
            {progressPercent}% complete
          </span>
        </div>

        {/* Progress Bar */}
        <ProgressBar value={progressPercent} size="md" />

        {/* Single-line mono stats */}
        <p className="font-mono-tech text-[11.5px] text-[#9B9993] leading-relaxed">
          {completedLevels} of {totalLevels} levels done
          <span className="mx-2 text-[#6C6A65]">•</span>
          {formatTime(timeInvestedMinutes)} invested
          {currentLevelTitle && (
            <>
              <span className="mx-2 text-[#6C6A65]">•</span>
              Current:{" "}
              <span className="text-[#F2F0EA]">{currentLevelTitle}</span>
            </>
          )}
        </p>

        {/* AI Insight */}
        {insight && (
          <p className="text-[13.5px] text-[#F2F0EA] leading-relaxed">
            {insight}
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {roadmapId && (
            <Link href={`/roadmap/${roadmapId}`}>
              <Button size="md">
                Continue Roadmap
                <Icon.ArrowRight className="w-4 h-4" />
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
