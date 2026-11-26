"use client";

import { useState } from "react";
import { Check, X, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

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
    <div className="rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] overflow-hidden">
      <div className="h-[3px] bg-emerald-500" />

      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            Quick Check • {topicTitle}
          </span>
          {hasAnswered && (
            <span
              className={cn(
                "text-xs font-semibold px-2.5 py-0.5 rounded-full",
                isCorrect
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-red-500/15 text-red-400"
              )}
            >
              {isCorrect ? "Correct" : "Not quite"}
            </span>
          )}
        </div>

        <p className="text-base font-medium text-[var(--text-primary)] leading-relaxed">
          {question}
        </p>

        <div className="space-y-2.5">
          {options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;
            const isRightOption = idx === correctIndex;

            let optionStyle =
              "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-medium)]";

            if (hasAnswered) {
              if (isRightOption) {
                optionStyle =
                  "bg-emerald-500/10 border-emerald-500/60 text-emerald-300";
              } else if (isSelected && !isRightOption) {
                optionStyle = "bg-red-500/10 border-red-500/60 text-red-300";
              } else {
                optionStyle =
                  "bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-tertiary)] opacity-70";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "w-full flex items-center justify-between gap-3 px-4 py-3 rounded-[var(--radius-md)] border text-left text-sm transition-colors cursor-pointer disabled:cursor-default",
                  optionStyle
                )}
              >
                <span>{opt}</span>
                {hasAnswered && isRightOption && (
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                )}
                {hasAnswered && isSelected && !isRightOption && (
                  <X className="w-4 h-4 text-red-400 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && explanation && (
          <div className="p-4 rounded-[var(--radius-md)] bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] leading-relaxed">
            {explanation}
          </div>
        )}

        {hasAnswered && onNextQuestion && (
          <div className="pt-1">
            <Button size="md" onClick={() => onNextQuestion(topicTitle)}>
              Next Question
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
