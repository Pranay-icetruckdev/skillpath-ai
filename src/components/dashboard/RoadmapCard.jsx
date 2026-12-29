"use client";

import Link from "next/link";
import { motion } from "motion/react";
import ProgressBar from "@/components/ui/ProgressBar";
import { Icon } from "@/components/ui/EditorialIcons";
import { calcProgress } from "@/lib/utils";

export default function RoadmapCard({ roadmap, index = 0 }) {
  const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
  const completedCount =
    nodes.length > 0
      ? nodes.filter((n) => n.status === "completed").length
      : roadmap.completedCount || 0;
  const totalCount =
    roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
  const progress = calcProgress(completedCount, totalCount);
  const isComplete = progress === 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      className="h-full"
    >
      <Link href={`/roadmap/${roadmap.id}`} className="block h-full">
        <div className="group h-full rounded-lg bg-[#15171A] border border-[#262930] hover:border-[#363A44] overflow-hidden transition-colors flex flex-col justify-between cursor-pointer">
          <div>
            <div
              className={`h-[2px] w-full ${
                isComplete ? "bg-[#10B981]" : "bg-[#E05A3A]"
              }`}
            />

            <div className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9B9993]">
                  {roadmap.level || "Beginner"} • ~{roadmap.estimatedWeeks || 4} weeks
                </span>
                {isComplete && (
                  <span className="font-mono-tech text-[10px] uppercase px-1.5 py-0.5 rounded-sm bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981]">
                    Complete
                  </span>
                )}
              </div>

              <h3 className="text-[15.5px] font-semibold text-[#F2F0EA] group-hover:text-[#E05A3A] transition-colors leading-snug mb-1.5">
                {roadmap.title}
              </h3>
              <p className="text-[13px] text-[#9B9993] mb-4 line-clamp-2 leading-relaxed">
                {roadmap.shortDescription || roadmap.description}
              </p>

              <div className="flex items-center justify-between font-mono-tech text-[11px] mb-1.5">
                <span className="text-[#F2F0EA] font-medium">{progress}%</span>
                <span className="inline-flex items-center gap-1 text-[#6C6A65]">
                  <Icon.Book className="w-3.5 h-3.5" />
                  {completedCount} / {totalCount} topics
                </span>
              </div>
              <ProgressBar value={progress} size="sm" />
            </div>
          </div>

          <div className="px-5 py-3 border-t border-[#262930] bg-[#121418]/40 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#6C6A65]">
              <Icon.Clock className="w-3.5 h-3.5" />~
              {roadmap.estimatedWeeks || 4} weeks
            </span>
            <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#E05A3A] group-hover:text-[#C94B2D] transition-colors">
              Open Roadmap
              <Icon.ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
