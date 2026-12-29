"use client";

import Link from "next/link";
import { motion } from "motion/react";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import { Icon } from "@/components/ui/EditorialIcons";
import { calcProgress } from "@/lib/utils";

export default function ContinueLearning({ roadmap }) {
  if (!roadmap) return null;

  const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
  const stages = Array.isArray(roadmap.stages) ? roadmap.stages : [];

  const completedCount =
    nodes.length > 0
      ? nodes.filter((n) => n.status === "completed").length
      : roadmap.completedCount || 0;
  const totalCount =
    roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
  const progress = calcProgress(completedCount, totalCount);

  const currentNode =
    nodes.find((n) => n.status === "current") ||
    nodes.find((n) => n.status !== "completed") ||
    nodes[0];
  const stageIndex =
    stages.findIndex((s) => s.id === currentNode?.stageId) + 1 || 1;
  const totalStages = stages.length || 1;
  const isComplete = progress === 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="rounded-lg bg-[#15171A] border border-[#262930] hover:border-[#363A44] overflow-hidden transition-colors">
        <div
          className={`h-[2px] w-full ${
            isComplete ? "bg-[#10B981]" : "bg-[#E05A3A]"
          }`}
        />

        <div className="p-6 lg:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#E05A3A]">
              <Icon.Explore className="w-3.5 h-3.5" />
              <span>Continue Learning</span>
            </div>
            <div className="font-mono-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
              {(roadmap.level || "Beginner")} • ~{roadmap.estimatedWeeks || 4} weeks
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-1 min-w-0">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F2F0EA] mb-1.5">
                {roadmap.title}
              </h3>
              <p className="text-[13.5px] text-[#9B9993] mb-5 leading-relaxed">
                {currentNode
                  ? `Next up: ${currentNode.title}`
                  : roadmap.shortDescription || roadmap.description}
              </p>

              <div className="flex flex-wrap items-center gap-5 mb-4">
                <div>
                  <span className="font-mono-tech text-xl font-bold text-[#F2F0EA]">
                    {progress}%
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6C6A65] ml-1.5">
                    complete
                  </span>
                </div>
                <div className="w-px h-6 bg-[#262930]" />
                <div>
                  <span className="font-mono-tech text-[14px] font-semibold text-[#F2F0EA]">
                    Stage {stageIndex}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6C6A65] ml-1.5">
                    of {totalStages}
                  </span>
                </div>
                <div className="w-px h-6 bg-[#262930]" />
                <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#9B9993]">
                  <Icon.Book className="w-3.5 h-3.5 text-[#6C6A65]" />
                  <span>
                    {completedCount} / {totalCount} topics
                  </span>
                </div>
              </div>

              <ProgressBar value={progress} size="md" />
            </div>

            <div className="lg:ml-6 shrink-0">
              <Link href={`/roadmap/${roadmap.id}`} className="block">
                <Button size="lg" className="w-full lg:w-auto">
                  Continue Learning
                  <Icon.ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {nodes.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mt-6 pt-4 border-t border-[#262930]">
              <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#6C6A65] mr-2">
                Nodes
              </span>
              {nodes.slice(0, 20).map((node) => (
                <div
                  key={node.id}
                  title={node.title}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    node.status === "completed"
                      ? "bg-[#10B981]"
                      : node.status === "current"
                      ? "bg-[#E05A3A]"
                      : node.type === "milestone"
                      ? "bg-[#D4A14A]/70"
                      : "bg-[#262930]"
                  }`}
                />
              ))}
              {nodes.length > 20 && (
                <span className="font-mono-tech text-[10px] text-[#6C6A65] ml-1">
                  +{nodes.length - 20}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
