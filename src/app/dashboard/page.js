"use client";

import { motion } from "motion/react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import StatsBar from "@/components/dashboard/StatsBar";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { getGreeting } from "@/lib/utils";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function DashboardPage() {
  const greeting = getGreeting();
  const { user, profile } = useAuth();
  const { roadmaps, latestRoadmap, recentRoadmaps, stats } = useRoadmaps();

  const displayName =
    profile?.full_name ||
    profile?.username ||
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.email?.split("@")[0] ||
    "Learner";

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 lg:py-10 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div>
            <div className="font-mono-tech text-[11px] text-[#9B9993] uppercase tracking-wider mb-1">
              Workspace Overview
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              {greeting}, {displayName}
            </h1>
            <p className="text-[14px] text-[#9B9993] mt-1">
              Track your active learning architectures and pick up right where you left off.
            </p>
          </div>
          <Link href="/dashboard/create" className="shrink-0">
            <Button size="md">
              <Icon.Plus className="w-4 h-4" />
              Create New Roadmap
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <StatsBar user={userStats} />

        {/* Active Roadmap / Empty State */}
        {latestRoadmap ? (
          <ContinueLearning roadmap={latestRoadmap} />
        ) : (
          <div className="rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden">
            <div className="h-[2px] w-full bg-[#E05A3A]" />
            <div className="p-8 sm:p-10 text-center">
              <div className="w-11 h-11 mx-auto rounded-md bg-[#E05A3A]/12 border border-[#E05A3A]/30 flex items-center justify-center mb-4">
                <Icon.Explore className="w-5 h-5 text-[#E05A3A]" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[#F2F0EA] mb-2">
                No active roadmap yet
              </h3>
              <p className="text-[13.5px] text-[#9B9993] max-w-md mx-auto mb-6 leading-relaxed">
                Start your first learning path today. Specify any digital or physical skill and let AI generate a structured progression system.
              </p>
              <Link href="/dashboard/create">
                <Button size="md">
                  <Icon.Plus className="w-4 h-4" />
                  Generate Your First Skill Path
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Recent Roadmaps (Max 4) */}
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[16px] font-semibold text-[#F2F0EA]">
                Recent Roadmaps
              </h2>
              <span className="font-mono-tech text-[11px] text-[#6C6A65]">
                Showing {Math.min(4, roadmaps.length)} of {roadmaps.length} roadmaps
              </span>
            </div>
            {roadmaps.length > 0 && (
              <Link
                href="/dashboard/roadmaps"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#E05A3A] hover:underline shrink-0"
              >
                View all roadmaps
                <Icon.ArrowRight className="w-3.5 h-3.5" />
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
            <div className="rounded-lg bg-[#15171A] border border-dashed border-[#262930] p-10 text-center">
              <p className="text-[13.5px] text-[#9B9993] mb-3">
                No roadmaps created yet.
              </p>
              <Link
                href="/dashboard/explore"
                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#E05A3A] hover:underline"
              >
                Browse community roadmaps
                <Icon.ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/dashboard/create"
            className="group p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#E05A3A]/50 transition-colors flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-[15px] font-semibold text-[#F2F0EA]">
                + Create New Roadmap
              </div>
              <div className="text-[13px] text-[#9B9993] mt-0.5">
                Launch the 5-step precision intake wizard
              </div>
            </div>
            <Icon.ArrowRight className="w-4 h-4 text-[#E05A3A] shrink-0" />
          </Link>

          <Link
            href="/dashboard/mentor"
            className="group p-5 rounded-lg bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] transition-colors flex items-center justify-between gap-4"
          >
            <div>
              <div className="text-[15px] font-semibold text-[#F2F0EA]">
                Open AI Mentor
              </div>
              <div className="text-[13px] text-[#9B9993] mt-0.5">
                Ask doubts, take quizzes, or summarize progress
              </div>
            </div>
            <Icon.Mentor className="w-4 h-4 text-[#9B9993] group-hover:text-[#F2F0EA] transition-colors shrink-0" />
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
