"use client";

import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/EditorialIcons";

export default function StepIndicator({ currentStep, totalSteps }) {
  return (
    <div className="flex items-center" role="list" aria-label="Creation progress">
      {Array.from({ length: totalSteps }, (_, i) => {
        const step = i + 1;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <div key={step} className="flex items-center" role="listitem">
            <div
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "w-8 h-8 rounded-full font-mono-tech text-[12px] font-semibold flex items-center justify-center transition-colors duration-200",
                isCompleted && "bg-[#10B981] text-[#0E0F11]",
                isCurrent && "bg-[#E05A3A] text-[#0E0F11]",
                !isCompleted &&
                  !isCurrent &&
                  "bg-[#1C1F24] border border-[#262930] text-[#6C6A65]"
              )}
            >
              {isCompleted ? (
                <Icon.Check className="w-3.5 h-3.5" />
              ) : (
                step
              )}
            </div>
            {i < totalSteps - 1 && (
              <div
                className={cn(
                  "w-8 sm:w-12 h-[1.5px] transition-colors duration-200",
                  isCompleted ? "bg-[#10B981]" : "bg-[#262930]"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
