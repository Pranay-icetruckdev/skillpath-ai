"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { Lock } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import RoadmapPath from "@/components/roadmap/RoadmapPath";
import ProgressBar from "@/components/ui/ProgressBar";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { Icon } from "@/components/ui/EditorialIcons";
import { reactRoadmap, allRoadmaps } from "@/lib/mock-data";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";
import { calcProgress } from "@/lib/utils";

export default function RoadmapPage() {
  const params = useParams();
  const { user } = useAuth();
  const { getRoadmapById, toggleRoadmapVisibility } = useRoadmaps();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [updatingVisibility, setUpdatingVisibility] = useState(false);

  const foundRoadmap = getRoadmapById(params?.id);
  const roadmap =
    foundRoadmap ||
    allRoadmaps.find((r) => r.id === params?.id) ||
    reactRoadmap;

  const isOwner = !roadmap.userId || (user && roadmap.userId === user.id);

  const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
  const completed =
    nodes.length > 0
      ? nodes.filter((n) => n.status === "completed").length
      : roadmap.completedCount || 0;
  const total =
    roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
  const progress = calcProgress(completed, total);

  // Check if roadmap has nodes
  const hasNodes = nodes.length > 0;
  const isPublic = roadmap.isPublic !== false;

  const handleConfirmMakePrivate = async () => {
    try {
      setUpdatingVisibility(true);
      await toggleRoadmapVisibility(roadmap.id, false);
      setConfirmOpen(false);
    } catch (err) {
      alert("Failed to make private: " + err.message);
    } finally {
      setUpdatingVisibility(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Back link */}
        <Link
          href="/dashboard/roadmaps"
          className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#9B9993] hover:text-[#F2F0EA] transition-colors mb-7 group"
        >
          <Icon.ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to Roadmaps
        </Link>

        {/* Editorial Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="mb-10 pb-8 border-b border-[#262930]"
        >
          {/* Meta & Visibility Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em]">
              <span className="px-2 py-0.5 rounded-[4px] bg-[#E05A3A]/12 border border-[#E05A3A]/30 text-[#E05A3A]">
                {roadmap.level || "Beginner"}
              </span>
              <span className="text-[#363A44]">/</span>
              <span className="text-[#9B9993]">
                {roadmap.learningStyle || "Mixed"} Learning
              </span>
            </div>

            {/* Explore Visibility & Star Counter */}
            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  if (isPublic) {
                    setConfirmOpen(true);
                  } else {
                    toggleRoadmapVisibility(roadmap.id, true);
                  }
                }}
                disabled={updatingVisibility}
                title={
                  isPublic
                    ? "Visible on Explore — click to make private"
                    : "Private — click to publish to Explore"
                }
                className={`inline-flex items-center gap-2 font-mono-tech text-[11px] px-3 py-1.5 rounded-[4px] border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  isPublic
                    ? "bg-[#15171A] border-[#262930] hover:border-[#363A44] text-[#F2F0EA]"
                    : "bg-[#121418] border-[#262930] hover:border-[#363A44] text-[#9B9993] hover:text-[#F2F0EA]"
                }`}
              >
                {isPublic ? (
                  <>
                    <Icon.Globe className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="uppercase tracking-[0.08em]">
                      Public on Explore
                    </span>
                    <span className="w-px h-3 bg-[#262930]" />
                    <span className="inline-flex items-center gap-1 text-[#D4A14A] tabular-nums">
                      <Icon.Star className="w-3 h-3" filled />
                      {roadmap.starsCount || 0}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5 text-[#6C6A65]" strokeWidth={1.6} />
                    <span className="uppercase tracking-[0.08em]">
                      Private · Click to Share
                    </span>
                  </>
                )}
              </button>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-[#F2F0EA] mb-3">
            {roadmap.title}
          </h1>
          <p className="text-[15px] text-[#9B9993] leading-relaxed max-w-2xl mb-7">
            {roadmap.description || roadmap.shortDescription}
          </p>

          {/* Telemetry Card */}
          <div className="rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden max-w-2xl">
            <div className="flex flex-wrap items-center divide-y sm:divide-y-0 sm:divide-x divide-[#262930]">
              <div className="px-5 py-3.5 flex items-baseline gap-2.5 flex-1 min-w-[140px]">
                <span
                  className={`font-mono-tech text-2xl font-medium tabular-nums tracking-tight ${
                    progress === 100 ? "text-[#10B981]" : "text-[#E05A3A]"
                  }`}
                >
                  {progress}%
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6C6A65]">
                  Complete
                </span>
              </div>

              <div className="px-5 py-3.5 flex items-center gap-2.5 flex-1 min-w-[150px]">
                <Icon.Book className="w-4 h-4 text-[#6C6A65] flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[13px] text-[#F2F0EA] tabular-nums">
                    {completed} / {total}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#6C6A65]">
                    Topics
                  </span>
                </div>
              </div>

              <div className="px-5 py-3.5 flex items-center gap-2.5 flex-1 min-w-[140px]">
                <Icon.Clock className="w-4 h-4 text-[#6C6A65] flex-shrink-0" />
                <div className="flex flex-col">
                  <span className="font-mono-tech text-[13px] text-[#F2F0EA] tabular-nums">
                    ~{roadmap.estimatedWeeks || 4} weeks
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#6C6A65]">
                    Est. Pace
                  </span>
                </div>
              </div>
            </div>

            <div className="px-5 py-3 bg-[#121418] border-t border-[#262930]">
              <ProgressBar value={progress} size="md" />
            </div>
          </div>
        </motion.header>

        {/* Roadmap Path */}
        {hasNodes ? (
          <RoadmapPath roadmap={roadmap} />
        ) : (
          <div className="text-center py-20 px-6 rounded-lg bg-[#15171A] bg-blueprint-dots border border-[#262930]">
            <div className="w-11 h-11 rounded-md bg-[#121418] border border-[#262930] flex items-center justify-center mx-auto mb-4 text-[#E05A3A]">
              <Icon.Book className="w-5 h-5" />
            </div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6C6A65] mb-2">
              Path Blueprint
            </p>
            <h3 className="text-lg font-semibold tracking-tight text-[#F2F0EA] mb-2">
              Interactive Levels Generation
            </h3>
            <p className="text-[13.5px] text-[#9B9993] max-w-md mx-auto mb-6 leading-relaxed">
              Detailed interactive nodes for this custom path will be generated in the next step.
            </p>
            <Link
              href="/roadmap/roadmap-react"
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.1em] px-4 py-2 rounded-[4px] bg-[#121418] border border-[#262930] hover:border-[#363A44] text-[#E05A3A] transition-colors"
            >
              Explore sample React Development interactive path
              <Icon.ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Double-confirmation modal before making a roadmap private */}
        <ConfirmModal
          isOpen={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={handleConfirmMakePrivate}
          roadmapTitle={roadmap.title}
          starsCount={roadmap.starsCount || 0}
          title="Remove from Explore Page?"
          description="Are you sure you want to unshare this roadmap from the community Explore page? Other learners won't be able to discover or clone your roadmap."
          rewardNotice="In future updates, creators whose roadmaps earn stars will be rewarded with exclusive perks, creator badges, and platform benefits! Keeping it public helps more learners."
          confirmText="Yes, Make Private"
          cancelText="Keep Public & Earn Stars"
          isLoading={updatingVisibility}
        />
      </div>
    </DashboardLayout>
  );
}
