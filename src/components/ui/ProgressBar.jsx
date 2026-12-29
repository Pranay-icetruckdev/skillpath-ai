"use client";

import { cn } from "@/lib/utils";

export default function ProgressBar({
  value = 0,
  size = "md",
  showLabel = false,
  className,
}) {
  const clamped = Math.min(100, Math.max(0, value));

  const heights = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2.5",
  };

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5 font-mono-tech text-[11px]">
          <span className="text-[#6C6A65] uppercase tracking-wider">
            Progress
          </span>
          <span className="text-[#F2F0EA]">{clamped}%</span>
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-[#262930] overflow-hidden",
          heights[size] || heights.md
        )}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            clamped === 100 ? "bg-[#10B981]" : "bg-[#E05A3A]"
          )}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
