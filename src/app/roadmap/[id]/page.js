"use client";

import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, Clock, BookOpen, Sparkles } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import RoadmapPath from "@/components/roadmap/RoadmapPath";
import ProgressBar from "@/components/ui/ProgressBar";
import { reactRoadmap, allRoadmaps } from "@/lib/mock-data";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";
import { calcProgress } from "@/lib/utils";

export default function RoadmapPage() {
  const params = useParams();
  const { getRoadmapById } = useRoadmaps();

  const foundRoadmap = getRoadmapById(params?.id);
  const roadmap =
    foundRoadmap ||
    allRoadmaps.find((r) => r.id === params?.id) ||
    reactRoadmap;

  const total = roadmap.totalCount || (roadmap.nodes ? roadmap.nodes.length : 1);
  const completed = roadmap.completedCount || 0;
  const progress = calcProgress(completed, total);

  // Check if roadmap has nodes
  const hasNodes = Array.isArray(roadmap.nodes) && roadmap.nodes.length > 0;

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Back button */}
        <Link
          href="/dashboard/roadmaps"
          className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Roadmaps
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)] mb-2">
            <span>{roadmap.level || "Beginner"}</span>
            <span>•</span>
            <span>{roadmap.learningStyle || "Mixed"} Learning</span>
          </div>

          <h1 className="font-display text-4xl lg:text-5xl font-bold text-[var(--text-primary)] mb-3">
            {roadmap.title}
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mb-8">
            {roadmap.description || roadmap.shortDescription}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <div className="flex items-center gap-4">
              <div>
                <span className="font-display text-3xl font-bold text-[var(--accent-primary)]">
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
              {completed} / {total} Topics
            </div>

            <div className="w-px h-8 bg-[var(--border-subtle)]" />

            <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <Clock className="w-4 h-4" />
              ~{roadmap.estimatedWeeks || 4} weeks
            </div>
          </div>

          <ProgressBar value={progress} size="md" className="max-w-lg" />
        </motion.div>

        {/* Roadmap Path */}
        {hasNodes ? (
          <RoadmapPath roadmap={roadmap} />
        ) : (
          <div className="text-center py-20 rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <Sparkles className="w-8 h-8 text-[var(--accent-primary)] mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)] mb-1">
              Interactive Levels Generation
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto mb-4">
              Detailed interactive nodes for this custom path will be generated in the next step.
            </p>
            <Link
              href="/roadmap/roadmap-react"
              className="text-[var(--accent-primary)] hover:underline text-sm font-medium"
            >
              Explore sample React Development interactive path →
            </Link>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
