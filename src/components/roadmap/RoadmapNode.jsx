"use client";

import { motion } from "motion/react";
import { Lock, Diamond, Trophy } from "lucide-react";
import { Icon } from "@/components/ui/EditorialIcons";
import { cn } from "@/lib/utils";

export default function RoadmapNode({ node, index, onClick, position = "left" }) {
  const isLeft = position === "left";
  const isMilestone = node.type === "milestone";
  const isFinal = node.type === "final";
  const status = node.status || "locked";
  const isClickable = status !== "locked";

  const sizeClass = isFinal
    ? "w-14 h-14"
    : isMilestone
    ? "w-12 h-12"
    : status === "current"
    ? "w-12 h-12"
    : "w-11 h-11";

  const getVisualClasses = () => {
    if (status === "completed") {
      return "bg-[#10B981] border-[#10B981] text-[#0E0F11]";
    }
    if (status === "current") {
      return "bg-[#E05A3A] border-[#E05A3A] text-[#0E0F11] ring-2 ring-[#E05A3A]/35 ring-offset-2 ring-offset-[#0E0F11]";
    }
    if (status === "available") {
      if (isFinal) {
        return "bg-[#15171A] border-[#C94B2D] hover:bg-[#1C1F24] hover:border-[#E05A3A] text-[#E05A3A]";
      }
      if (isMilestone) {
        return "bg-[#15171A] border-[#E05A3A] hover:bg-[#1C1F24] text-[#E05A3A]";
      }
      return "bg-[#15171A] border-[#363A44] hover:border-[#E05A3A]/70 hover:bg-[#1C1F24] text-[#9B9993]";
    }
    return "bg-[#0E0F11] border-[#262930] text-[#6C6A65]";
  };

  const renderIcon = () => {
    if (status === "completed") {
      return <Icon.Check className="w-5 h-5" />;
    }
    if (status === "locked") {
      return <Lock className="w-4 h-4" strokeWidth={1.6} />;
    }
    if (isFinal) {
      return (
        <Trophy
          className={cn(
            "w-5 h-5",
            status === "current" ? "text-[#0E0F11]" : "text-[#E05A3A]"
          )}
          strokeWidth={1.75}
        />
      );
    }
    if (isMilestone) {
      return (
        <Diamond
          className={cn(
            "w-4 h-4",
            status === "current" ? "text-[#0E0F11]" : "text-[#E05A3A]"
          )}
          strokeWidth={1.75}
        />
      );
    }
    if (status === "current") {
      return <div className="w-2.5 h-2.5 rounded-[2px] bg-[#0E0F11]" />;
    }
    return <div className="w-2 h-2 rounded-full bg-[#9B9993]" />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(index * 0.05, 0.5),
        duration: 0.3,
      }}
      className={cn(
        "flex items-center gap-4 relative",
        isLeft ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Crisp geometric node */}
      <button
        type="button"
        onClick={() => isClickable && onClick?.(node)}
        disabled={!isClickable}
        aria-label={`${node.title} — ${status}`}
        className={cn(
          "relative flex-shrink-0 flex items-center justify-center border transition-all duration-150",
          sizeClass,
          isMilestone ? "rounded-[4px] rotate-45" : "rounded-full",
          isFinal && !isMilestone && "rounded-lg",
          getVisualClasses(),
          isClickable
            ? "cursor-pointer hover:scale-[1.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0F11]"
            : "cursor-not-allowed opacity-70"
        )}
      >
        <span className={cn("flex items-center justify-center", isMilestone && "-rotate-45")}>
          {renderIcon()}
        </span>
      </button>

      {/* Node Label */}
      <div
        className={cn(
          "flex flex-col min-w-0",
          isLeft ? "items-start text-left" : "items-end text-right"
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2 mb-0.5",
            !isLeft && "flex-row-reverse"
          )}
        >
          <span
            className={cn(
              "font-mono-tech text-[10px] uppercase tracking-[0.14em]",
              status === "completed"
                ? "text-[#10B981]"
                : status === "current"
                ? "text-[#E05A3A]"
                : "text-[#6C6A65]"
            )}
          >
            Level {node.levelNumber || node.order || index + 1}
          </span>

          {(isMilestone || isFinal) && status !== "locked" && (
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.12em] px-1.5 py-0.5 rounded-[3px] bg-[#15171A] border border-[#262930] text-[#E05A3A]">
              {isFinal ? "Capstone" : "Milestone"}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => isClickable && onClick?.(node)}
          disabled={!isClickable}
          className={cn(
            "text-[14px] font-medium leading-snug tracking-tight transition-colors",
            isLeft ? "text-left" : "text-right",
            status === "completed" && "text-[#F2F0EA] hover:text-[#10B981]",
            status === "current" && "text-[#F2F0EA] hover:text-[#E05A3A]",
            status === "available" && "text-[#F2F0EA] hover:text-[#E05A3A]",
            status === "locked" && "text-[#6C6A65]",
            isClickable ? "cursor-pointer" : "cursor-not-allowed"
          )}
        >
          {node.title}
        </button>

        {status === "current" && (
          <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#E05A3A] mt-1">
            <span className="w-1.5 h-1.5 rounded-[1px] bg-[#E05A3A]" />
            In Progress
          </span>
        )}
        {status === "completed" && (
          <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#10B981] mt-1">
            <Icon.Check className="w-3 h-3" />
            Completed
          </span>
        )}
      </div>
    </motion.div>
  );
}
