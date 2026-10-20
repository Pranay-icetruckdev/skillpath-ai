"use client";

import { cn } from "@/lib/utils";

export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <div key={step} className="flex items-center gap-2">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300",
                isCompleted &&
                  "bg-[var(--node-completed)] text-white",
                isCurrent &&
                  "bg-[var(--accent-primary)] text-neutral-950 font-bold shadow-[var(--shadow-glow-primary)]",
                !isCompleted &&
                  !isCurrent &&
                  "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]"
              )}
            >
              {isCompleted ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M3 7L6 10L11 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                step
              )}
            </div>
            {i < totalSteps - 1 && (
              <div
                className="w-8 lg:w-12 h-0.5 rounded-full transition-all duration-300"
                style={{
                  background: isCompleted
                    ? "var(--node-completed)"
                    : "var(--border-subtle)",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
