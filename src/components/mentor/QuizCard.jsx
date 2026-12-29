"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { cn } from "@/lib/utils";

function CloseXIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 5L15 15M15 5L5 15" strokeLinecap="round" />
    </svg>
  );
}

export default function QuizCard({ data, onNextQuestion }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  if (!data) return null;

  const {
    topicTitle = "Knowledge Check",
    question = "",
    options = [],
    correctIndex = 0,
    explanation = "",
  } = data;

  const hasAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === correctIndex;

  return (
    <div className="rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden">
      <div className="h-[2px] bg-[#10B981]" />

      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.12em] text-[#10B981]">
            Quick Check • {topicTitle}
          </span>
          {hasAnswered && (
            <span
              className={cn(
                "font-mono-tech text-[10.5px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-sm border",
                isCorrect
                  ? "bg-[#10B981]/12 border-[#10B981]/35 text-[#10B981]"
                  : "bg-[#D64545]/12 border-[#D64545]/35 text-[#D64545]"
              )}
            >
              {isCorrect ? "Correct" : "Not quite"}
            </span>
          )}
        </div>

        <p className="text-[15px] font-medium text-[#F2F0EA] leading-relaxed">
          {question}
        </p>

        <div className="space-y-2">
          {options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;
            const isRightOption = idx === correctIndex;
            const optionLetter = String.fromCharCode(65 + idx);
            const strippedOpt =
              typeof opt === "string"
                ? opt.replace(/^[A-D][).:\-]\s*/i, "")
                : opt;

            let optionStyle =
              "bg-[#121418] border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24] hover:border-[#363A44]";
            let badgeStyle = "bg-[#15171A] border-[#262930] text-[#6C6A65]";

            if (hasAnswered) {
              if (isRightOption) {
                optionStyle =
                  "bg-[#10B981]/10 border-[#10B981]/50 text-[#F2F0EA]";
                badgeStyle =
                  "bg-[#10B981]/20 border-[#10B981]/50 text-[#10B981]";
              } else if (isSelected && !isRightOption) {
                optionStyle =
                  "bg-[#D64545]/10 border-[#D64545]/50 text-[#F2F0EA]";
                badgeStyle =
                  "bg-[#D64545]/20 border-[#D64545]/50 text-[#D64545]";
              } else {
                optionStyle =
                  "bg-[#121418] border-[#262930] text-[#6C6A65] opacity-60";
                badgeStyle = "bg-[#15171A] border-[#262930] text-[#6C6A65]";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border text-left text-[13.5px] transition-colors cursor-pointer disabled:cursor-default",
                  optionStyle
                )}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={cn(
                      "w-6 h-6 rounded-sm border font-mono-tech text-[11px] font-semibold flex items-center justify-center shrink-0",
                      badgeStyle
                    )}
                  >
                    {optionLetter}
                  </span>
                  <span className="leading-snug">{strippedOpt}</span>
                </span>
                {hasAnswered && isRightOption && (
                  <Icon.Check className="w-4 h-4 text-[#10B981] shrink-0" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <CloseXIcon className="w-4 h-4 text-[#D64545] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && explanation && (
          <div className="p-4 rounded-md bg-[#0E0F11] border border-[#262930] space-y-1">
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#6C6A65]">
              Explanation
            </div>
            <p className="text-[13px] text-[#9B9993] leading-relaxed">
              {explanation}
            </p>
          </div>
        )}

        {hasAnswered && onNextQuestion && (
          <div className="pt-1">
            <Button size="md" onClick={() => onNextQuestion(topicTitle)}>
              Next Question
              <Icon.ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
