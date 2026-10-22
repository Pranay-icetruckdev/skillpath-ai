"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Plus, ArrowRight, Compass, Sparkles } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import StatsBar from "@/components/dashboard/StatsBar";
import Button from "@/components/ui/Button";
import { getGreeting } from "@/lib/utils";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function DashboardPage() {
  const greeting = getGreeting();
  const { user, profile } = useAuth();
  const { roadmaps, latestRoadmap, recentRoadmaps, loading, stats } = useRoadmaps();

  // User display name
  const displayName =
    profile?.full_name ||
    profile?.username ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Learner";

  // Dynamic live user stats aggregated from roadmaps and profile
  const topicsCompleted = Math.max(
    stats?.topicsCompleted ?? 0,
    profile?.topics_completed ?? 0
  );
  const learningTimeMinutes = Math.max(
    stats?.learningTimeMinutes ?? 0,
    profile?.learning_time_minutes ?? 0,
    topicsCompleted * 45
  );
  const milestonesReached = Math.max(
    stats?.milestonesReached ?? 0,
    Math.floor(topicsCompleted / 4)
  );
  const streak = Math.max(profile?.streak ?? 1, topicsCompleted > 0 ? 1 : 0);

  const userStats = {
    streak,
    topicsCompleted,
    learningTimeMinutes,
    milestonesReached,
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              {greeting}, {displayName}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Ready to continue your learning journey?
            </p>
          </div>
          <Link href="/dashboard/create">
            <Button size="lg">
              <Plus className="w-4 h-4" />
              Create New Roadmap
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <div className="mb-8">
          <StatsBar user={userStats} />
        </div>

        {/* Top Active Roadmap (Latest) */}
        <div className="mb-10">
          {latestRoadmap ? (
            <ContinueLearning roadmap={latestRoadmap} />
          ) : (
            <div className="rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-8 text-center relative overflow-hidden">
              <div className="w-12 h-12 mx-auto rounded-full bg-[var(--accent-muted)] flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-[var(--accent-primary)]" />
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
                No active roadmap yet
              </h3>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto mb-6">
                Start your first learning path today! Specify any digital or physical skill and let AI generate a progression system.
              </p>
              <Link href="/dashboard/create">
                <Button size="md">
                  <Plus className="w-4 h-4" />
                  Generate Your First Skill Path
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Recent Roadmaps (Max 4) */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                Recent Roadmaps
              </h2>
              <span className="text-xs text-[var(--text-tertiary)]">
                Showing {Math.min(4, roadmaps.length)} of {roadmaps.length} roadmaps
              </span>
            </div>
            {roadmaps.length > 4 && (
              <Link
                href="/dashboard/roadmaps"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
              >
                View all roadmaps
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          {roadmaps.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recentRoadmaps.map((roadmap, i) => (
                <RoadmapCard key={roadmap.id} roadmap={roadmap} index={i} />
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--radius-lg)] border border-dashed border-[var(--border-subtle)] p-8 text-center text-[var(--text-secondary)]">
              No roadmaps created yet.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
