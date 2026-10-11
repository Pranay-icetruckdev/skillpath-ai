"use client";

import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, Clock, BookOpen } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import RoadmapPath from "@/components/roadmap/RoadmapPath";
import ProgressBar from "@/components/ui/ProgressBar";
import { reactRoadmap, allRoadmaps } from "@/lib/mock-data";
import { calcProgress } from "@/lib/utils";

export default function RoadmapPage() {
  const params = useParams();
  const roadmap =
    allRoadmaps.find((r) => r.id === params.id) || reactRoadmap;

  const progress = calcProgress(roadmap.completedCount, roadmap.totalCount);

  // Only render the full roadmap for the React roadmap (which has nodes)
  const hasNodes = roadmap.nodes && roadmap.nodes.length > 0;

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Back button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-3">
            {roadmap.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mb-8">
            {roadmap.description}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div>
                <span className="font-display text-3xl font-bold text-[var(--text-primary)]">
                  {progress}%
                </span>
                <span className="text-sm text-[var(--text-tertiary)] ml-1">
                  Complete
                </span>
              </div>
            </div>

            <div className="w-px h-8 bg-[var(--border-subtle)]" />

            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <BookOpen className="w-4 h-4" />
              {roadmap.completedCount} / {roadmap.totalCount} Topics
            </div>

            <div className="w-px h-8 bg-[var(--border-subtle)]" />

            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Clock className="w-4 h-4" />
              ~{roadmap.estimatedWeeks} weeks
            </div>
          </div>

          <ProgressBar value={progress} size="md" className="max-w-lg" />
        </motion.div>

        {/* Roadmap Path */}
        {hasNodes ? (
          <RoadmapPath roadmap={roadmap} />
        ) : (
          <div className="text-center py-20">
            <p className="text-[var(--text-secondary)]">
              Detailed roadmap view coming soon for this skill.
            </p>
            <Link
              href="/roadmap/roadmap-react"
              className="text-[var(--accent-primary)] hover:underline text-sm mt-2 inline-block"
            >
              View the React Development roadmap instead →
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
