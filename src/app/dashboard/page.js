"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Plus } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import RoadmapCard from "@/components/dashboard/RoadmapCard";
import StatsBar from "@/components/dashboard/StatsBar";
import Button from "@/components/ui/Button";
import { getGreeting } from "@/lib/utils";
import { currentUser, activeRoadmap, allRoadmaps } from "@/lib/mock-data";

export default function DashboardPage() {
  const greeting = getGreeting();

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
              {greeting}, {currentUser.name}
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
          <StatsBar user={currentUser} />
        </div>

        {/* Continue Learning */}
        <div className="mb-10">
          <ContinueLearning roadmap={activeRoadmap} />
        </div>

        {/* My Roadmaps */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              My Roadmaps
            </h2>
            <span className="text-sm text-[var(--text-tertiary)]">
              {allRoadmaps.length} roadmaps
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {allRoadmaps.map((roadmap, i) => (
              <RoadmapCard key={roadmap.id} roadmap={roadmap} index={i} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
