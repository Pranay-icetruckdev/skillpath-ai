"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { ArrowLeft, Clock, BookOpen, Sparkles, Globe, Lock, Star } from "lucide-react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import RoadmapPath from "@/components/roadmap/RoadmapPath";
import ProgressBar from "@/components/ui/ProgressBar";
import ConfirmModal from "@/components/ui/ConfirmModal";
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
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
              <span>{roadmap.level || "Beginner"}</span>
              <span>•</span>
              <span>{roadmap.learningStyle || "Mixed"} Learning</span>
            </div>

            {/* Explore Visibility & Star Counter */}
            {isOwner && (
              <button
                type="button"
                onClick={() => {
                  if (roadmap.isPublic !== false) {
                    setConfirmOpen(true);
                  } else {
                    toggleRoadmapVisibility(roadmap.id, true);
                  }
                }}
                disabled={updatingVisibility}
                title={
                  roadmap.isPublic !== false
                    ? "Visible on Explore — click to make private"
                    : "Private — click to publish to Explore"
                }
                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border transition-all cursor-pointer ${
                  roadmap.isPublic !== false
                    ? "bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20"
                    : "bg-[var(--bg-tertiary)] border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
                }`}
              >
                {roadmap.isPublic !== false ? (
                  <>
                    <Globe className="w-3.5 h-3.5 text-amber-400" />
                    <span>Public on Explore</span>
                    <span className="inline-flex items-center gap-0.5 ml-1 text-amber-300 font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {roadmap.starsCount || 0}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-3.5 h-3.5" />
                    <span>Private (Click to Share)</span>
                  </>
                )}
              </button>
            )}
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
