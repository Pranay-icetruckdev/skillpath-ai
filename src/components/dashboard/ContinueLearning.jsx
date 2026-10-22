"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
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
  const currentStage = stages.find(
    (s) => s.id === currentNode?.stageId
  );
  const stageIndex =
    stages.findIndex((s) => s.id === currentNode?.stageId) + 1 || 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] overflow-hidden relative">
        {/* Gradient top border accent */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
          }}
        />

        <div className="p-6 lg:p-8 bg-[var(--bg-secondary)]">
          {/* Header label */}
          <div className="flex items-center gap-2 mb-5">
            <Zap className="w-4 h-4 text-[var(--accent-primary)]" />
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              Continue Learning
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            {/* Left info */}
            <div className="flex-1">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                {roadmap.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {currentNode
                  ? `You're currently learning ${currentNode.title}`
                  : roadmap.shortDescription}
              </p>

              {/* Progress info */}
              <div className="flex items-center gap-6 mb-4">
                <div>
                  <span className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {progress}%
                  </span>
                  <span className="text-xs text-[var(--text-tertiary)] ml-1.5">
                    complete
                  </span>
                </div>
                <div className="w-px h-8 bg-[var(--border-subtle)]" />
                <div>
                  <span className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    Stage {stageIndex}
                  </span>
                  <span className="text-xs text-[var(--text-tertiary)] ml-1.5">
                    of {roadmap.stages.length}
                  </span>
                </div>
              </div>

              <ProgressBar value={progress} size="md" />
            </div>

            {/* Right CTA */}
            <div className="lg:ml-8 flex-shrink-0">
              <Link href={`/roadmap/${roadmap.id}`}>
                <Button size="lg" className="w-full lg:w-auto">
                  Continue Learning
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Mini node progress dots */}
          <div className="flex items-center gap-1.5 mt-6 pt-5 border-t border-[var(--border-subtle)]">
            {nodes.slice(0, 19).map((node) => (
              <div
                key={node.id}
                className="relative group"
                title={node.title}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full transition-all duration-200"
                  style={{
                    background:
                      node.status === "completed"
                        ? "var(--node-completed)"
                        : node.status === "current"
                        ? "var(--accent-primary)"
                        : node.type === "milestone"
                        ? "var(--node-milestone)"
                        : "var(--bg-tertiary)",
                    boxShadow:
                      node.status === "current"
                        ? "0 0 8px var(--node-current-glow)"
                        : "none",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
