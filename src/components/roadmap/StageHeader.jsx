"use client";

import { motion } from "motion/react";

export default function StageHeader({ stage, index }) {
  const stageNumber = String(stage?.order ?? index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      className="flex items-center gap-4 pt-6 pb-4"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-8 h-8 rounded-[4px] bg-[#15171A] border border-[#262930] flex items-center justify-center flex-shrink-0">
          <span className="font-mono-tech text-[11px] font-medium text-[#E05A3A] tabular-nums">
            {stageNumber}
          </span>
        </div>
        <div className="min-w-0">
          <h3 className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.16em] text-[#F2F0EA] truncate">
            {stage?.name}
          </h3>
          {stage?.description && (
            <p className="text-[12.5px] text-[#6C6A65] mt-0.5 leading-snug">
              {stage.description}
            </p>
          )}
        </div>
      </div>
      <div className="flex-1 h-px bg-[#262930] min-w-[24px]" />
    </motion.div>
  );
}
