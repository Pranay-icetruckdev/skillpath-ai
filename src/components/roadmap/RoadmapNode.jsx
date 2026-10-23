"use client";

import { motion } from "motion/react";
import { Check, Lock, Diamond, Star, Trophy, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RoadmapNode({ node, index, onClick, position = "left" }) {
  const isLeft = position === "left";

  const nodeStyles = {
    completed: {
      bg: "var(--node-completed)",
      border: "var(--node-completed)",
      shadow: "0 0 12px var(--node-completed-glow)",
      size: "w-12 h-12",
    },
    current: {
      bg: "var(--node-current)",
      border: "var(--node-current)",
      shadow: "0 0 20px var(--node-current-glow), 0 0 40px var(--node-current-glow)",
      size: "w-14 h-14",
    },
    available: {
      bg: "var(--bg-tertiary)",
      border: "var(--node-available)",
      shadow: "none",
      size: "w-12 h-12",
    },
    locked: {
      bg: "var(--node-locked)",
      border: "var(--border-subtle)",
      shadow: "none",
      size: "w-11 h-11",
    },
  };

  const style = nodeStyles[node.status];

  const isMilestone = node.type === "milestone";
  const isFinal = node.type === "final";

  const getNodeSize = () => {
    if (isFinal) return "w-16 h-16";
    if (isMilestone) return "w-14 h-14";
    return style.size;
  };

  const getNodeBg = () => {
    if (isMilestone && node.status !== "locked") return "var(--node-milestone)";
    if (isFinal && node.status !== "locked") return "var(--node-final)";
    return style.bg;
  };

  const getNodeBorder = () => {
    if (isMilestone && node.status !== "locked") return "var(--node-milestone)";
    if (isFinal && node.status !== "locked") return "var(--node-final)";
    return style.border;
  };

  const getNodeShadow = () => {
    if (isMilestone && node.status === "completed") return "0 0 16px var(--node-milestone-glow)";
    if (isFinal && node.status !== "locked") return "0 0 20px var(--node-final-glow)";
    return style.shadow;
  };

  const renderIcon = () => {
    if (node.status === "completed") {
      return <Check className="w-5 h-5 text-white" strokeWidth={3} />;
    }
    if (node.status === "current") {
      return <div className="w-3.5 h-3.5 rounded-full bg-neutral-950 animate-pulse" />;
    }
    if (node.status === "locked") {
      return <Lock className="w-4 h-4 text-[var(--text-tertiary)]" />;
    }
    if (isMilestone) {
      return <Diamond className="w-5 h-5 text-white" />;
    }
    if (isFinal) {
      return <Star className="w-6 h-6 text-white" fill="white" />;
    }
    return <div className="w-2.5 h-2.5 rounded-full bg-[var(--text-secondary)]" />;
  };

  const isClickable = node.status !== "locked";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.4,
        type: "spring",
        stiffness: 200,
      }}
      className={cn(
        "flex items-center gap-4",
        isLeft ? "flex-row" : "flex-row-reverse",
        "relative"
      )}
    >
      {/* Node circle */}
      <button
        onClick={() => isClickable && onClick?.(node)}
        disabled={!isClickable}
        className={cn(
          "relative flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 border-2",
          getNodeSize(),
          isClickable && "cursor-pointer hover:scale-110",
          !isClickable && "cursor-not-allowed opacity-60",
          node.status === "current" && "animate-pulse-glow",
          isMilestone && "rotate-45"
        )}
        style={{
          background: getNodeBg(),
          borderColor: getNodeBorder(),
          boxShadow: getNodeShadow(),
          borderRadius: isMilestone ? "var(--radius-md)" : "50%",
        }}
      >
        <span className={cn(isMilestone && "-rotate-45")}>
          {renderIcon()}
        </span>
      </button>

      {/* Label */}
      <div
        className={cn(
          "flex flex-col",
          isLeft ? "items-start" : "items-end text-right"
        )}
      >
        <span
          className={cn(
            "text-[10px] font-mono uppercase tracking-wider mb-0.5",
            node.status === "completed"
              ? "text-emerald-400/80"
              : node.status === "current"
              ? "text-[var(--accent-secondary)] font-bold"
              : "text-[var(--text-tertiary)]"
          )}
        >
          Level {node.levelNumber || node.order || index + 1}
        </span>
        <span
          className={cn(
            "text-sm font-semibold leading-tight",
            node.status === "completed" && "text-[var(--node-completed)]",
            node.status === "current" && "text-[var(--text-primary)]",
            node.status === "available" && "text-[var(--text-primary)]",
            node.status === "locked" && "text-[var(--text-tertiary)]"
          )}
        >
          {node.title}
        </span>
        {node.status === "current" && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-medium text-[var(--accent-primary)] mt-0.5 uppercase tracking-wider"
          >
            In Progress
          </motion.span>
        )}
        {node.status === "completed" && (
          <span className="inline-flex items-center gap-1 text-[10px] text-emerald-400 mt-0.5">
            <Check className="w-3 h-3" />
            Completed
          </span>
        )}
        {(isMilestone || isFinal) && node.status !== "locked" && (
          <span
            className="text-[10px] font-semibold mt-0.5 uppercase tracking-wider inline-flex items-center gap-1"
            style={{
              color: isFinal ? "var(--node-final)" : "var(--node-milestone)",
            }}
          >
            {isFinal ? (
              <>
                <Trophy className="w-3 h-3" />
                Final Project
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3" />
                Milestone
              </>
            )}
          </span>
        )}
      </div>
    </motion.div>
  );
}
