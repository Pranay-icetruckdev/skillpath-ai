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
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  };

  return (
    <div className={cn("w-full", className)}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-[var(--text-tertiary)]">Progress</span>
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {clamped}%
          </span>
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full bg-[var(--bg-tertiary)] overflow-hidden",
          heights[size]
        )}
      >
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${clamped}%`,
            background:
              clamped === 100
                ? "var(--node-completed)"
                : "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
          }}
        />
      </div>
    </div>
  );
}
