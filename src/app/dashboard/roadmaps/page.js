"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { Lock } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { Icon } from "@/components/ui/EditorialIcons";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";
import { calcProgress } from "@/lib/utils";

export default function MyRoadmapsPage() {
  const { roadmaps, deleteRoadmap, toggleRoadmapVisibility } = useRoadmaps();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [deletingId, setDeletingId] = useState(null);
  const [confirmModalData, setConfirmModalData] = useState({
    isOpen: false,
    roadmap: null,
  });

  const filteredRoadmaps = useMemo(() => {
    return roadmaps.filter((roadmap) => {
      const matchesSearch =
        roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (roadmap.shortDescription || roadmap.description || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesLevel =
        selectedLevel === "all" ||
        (roadmap.level || "beginner").toLowerCase() ===
          selectedLevel.toLowerCase();

      return matchesSearch && matchesLevel;
    });
  }, [roadmaps, searchQuery, selectedLevel]);

  const handleDelete = async (id, title) => {
    if (confirm(`Are you sure you want to delete the "${title}" roadmap?`)) {
      try {
        setDeletingId(id);
        await deleteRoadmap(id);
      } catch (err) {
        alert("Failed to delete roadmap: " + err.message);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleToggleVisibility = (roadmap, e) => {
    e?.preventDefault();
    e?.stopPropagation();
    const isCurrentlyPublic = roadmap.isPublic !== false;
    if (isCurrentlyPublic) {
      setConfirmModalData({
        isOpen: true,
        roadmap,
      });
    } else {
      toggleRoadmapVisibility(roadmap.id, true);
    }
  };

  const handleConfirmMakePrivate = async () => {
    if (!confirmModalData.roadmap) return;
    try {
      await toggleRoadmapVisibility(confirmModalData.roadmap.id, false);
    } catch (err) {
      alert("Failed to update visibility: " + err.message);
    } finally {
      setConfirmModalData({ isOpen: false, roadmap: null });
    }
  };

  const levelOptions = [
    { id: "all", label: "All Levels" },
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
  ];

  const hasActiveFilters = Boolean(searchQuery) || selectedLevel !== "all";

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 lg:py-10 space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/30 font-mono-tech text-[11px] text-[#E05A3A] mb-2">
              <Icon.Layers className="w-3.5 h-3.5" />
              Your Skill Library
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              My Roadmaps
            </h1>
            <p className="text-[13.5px] text-[#9B9993] mt-1">
              Explore, manage, and track all your custom learning paths
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link href="/dashboard/explore">
              <Button variant="secondary" size="md">
                <Icon.Globe className="w-4 h-4 text-[#9B9993]" />
                Explore Community
              </Button>
            </Link>
            <Link href="/dashboard/create">
              <Button size="md">
                <Icon.Plus className="w-4 h-4" />
                Create New
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="p-2.5 rounded-lg bg-[#15171A] border border-[#262930] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Icon.Search className="w-4 h-4 text-[#6C6A65] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by roadmap name or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-md bg-[#0E0F11] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors"
            />
          </div>

          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 md:pb-0">
            {levelOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedLevel(opt.id)}
                className={`px-3 py-1.5 rounded-md text-[12px] whitespace-nowrap transition-colors cursor-pointer ${
                  selectedLevel === opt.id
                    ? "bg-[#E05A3A] text-[#0E0F11] font-semibold"
                    : "text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24] font-medium"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Roadmaps Grid */}
        {filteredRoadmaps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredRoadmaps.map((roadmap, index) => {
              const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
              const completedCount =
                nodes.length > 0
                  ? nodes.filter((n) => n.status === "completed").length
                  : roadmap.completedCount || 0;
              const totalCount =
                roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
              const progress = calcProgress(completedCount, totalCount);
              const isComplete = progress === 100;
              const isDeleting = deletingId === roadmap.id;
              const isLatest = index === 0;

              return (
                <motion.div
                  key={roadmap.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                  className="group bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`h-[2px] w-full ${
                        isComplete ? "bg-[#10B981]" : "bg-[#E05A3A]"
                      }`}
                    />

                    <div className="p-5 space-y-4">
                      <div>
                        {/* Row 1: Tags + Trash */}
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                              {roadmap.level || "Beginner"}
                            </span>

                            {/* Public/Private Visibility & Star Counter */}
                            <button
                              type="button"
                              onClick={(e) => handleToggleVisibility(roadmap, e)}
                              title={
                                roadmap.isPublic !== false
                                  ? "Public on Explore — Click to unshare / make private"
                                  : "Private — Click to share on Explore page"
                              }
                              className={`inline-flex items-center gap-1 font-mono-tech text-[10px] px-2 py-0.5 rounded-sm border transition-colors cursor-pointer ${
                                roadmap.isPublic !== false
                                  ? "bg-[#D4A14A]/10 border-[#D4A14A]/30 text-[#D4A14A] hover:bg-[#D4A14A]/15"
                                  : "bg-[#1C1F24] border-[#262930] text-[#9B9993] hover:text-[#F2F0EA] hover:border-[#363A44]"
                              }`}
                            >
                              {roadmap.isPublic !== false ? (
                                <>
                                  <Icon.Globe className="w-2.5 h-2.5" />
                                  <span>Public</span>
                                  <span className="inline-flex items-center gap-0.5 ml-0.5 font-semibold">
                                    <Icon.Star className="w-2.5 h-2.5" filled />
                                    {roadmap.starsCount || 0}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Lock className="w-2.5 h-2.5" />
                                  <span>Private</span>
                                </>
                              )}
                            </button>

                            {isLatest && (
                              <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/35 text-[#E05A3A]">
                                Latest
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              handleDelete(roadmap.id, roadmap.title);
                            }}
                            disabled={isDeleting}
                            title="Delete this roadmap"
                            className="p-1.5 rounded-md text-[#6C6A65] hover:text-[#D64545] hover:bg-[#D64545]/10 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Icon.Trash className="w-4 h-4" />
                          </button>
                        </div>

                        <Link href={`/roadmap/${roadmap.id}`} className="block">
                          <h3
                            className={`text-[16px] font-semibold leading-snug mb-1.5 transition-colors ${
                              isLatest
                                ? "text-[#E05A3A] group-hover:text-[#C94B2D]"
                                : "text-[#F2F0EA] group-hover:text-[#E05A3A]"
                            }`}
                          >
                            {roadmap.title}
                          </h3>
                          <p className="text-[13px] text-[#9B9993] line-clamp-2 leading-relaxed">
                            {roadmap.shortDescription || roadmap.description}
                          </p>
                        </Link>
                      </div>

                      {/* Progress Row */}
                      <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between font-mono-tech text-[11px]">
                          <span className="text-[#F2F0EA] font-medium">
                            {progress}%
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#6C6A65]">
                            <Icon.Book className="w-3.5 h-3.5" />
                            {completedCount} / {totalCount} topics
                          </span>
                        </div>
                        <ProgressBar value={progress} size="sm" />
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-5 py-3 border-t border-[#262930] bg-[#121418]/40 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#6C6A65]">
                      <Icon.Clock className="w-3.5 h-3.5" />~
                      {roadmap.estimatedWeeks || 4} weeks
                    </span>

                    <Link
                      href={`/roadmap/${roadmap.id}`}
                      className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#E05A3A] hover:text-[#C94B2D] transition-colors"
                    >
                      Open Roadmap
                      <Icon.ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg bg-[#15171A] border border-[#262930] p-12 sm:p-16 text-center">
            <div className="w-12 h-12 mx-auto rounded-md bg-[#E05A3A]/12 border border-[#E05A3A]/30 flex items-center justify-center mb-4">
              <Icon.Layers className="w-5 h-5 text-[#E05A3A]" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-[#F2F0EA] mb-2">
              {hasActiveFilters
                ? "No matching roadmaps found"
                : "No roadmaps created yet"}
            </h3>
            <p className="text-[13.5px] text-[#9B9993] max-w-md mx-auto mb-6 leading-relaxed">
              {hasActiveFilters
                ? "Try clearing your filters or searching for another skill."
                : "Create your first learning journey. Our AI will break down any skill into structured progression levels."}
            </p>
            {hasActiveFilters ? (
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedLevel("all");
                }}
              >
                Clear Filters
              </Button>
            ) : (
              <Link href="/dashboard/create">
                <Button size="md">
                  <Icon.Plus className="w-4 h-4" />
                  Create Your First Roadmap
                </Button>
              </Link>
            )}
          </div>
        )}

        {/* Double-confirmation modal before making a roadmap private */}
        <ConfirmModal
          isOpen={confirmModalData.isOpen}
          onClose={() => setConfirmModalData({ isOpen: false, roadmap: null })}
          onConfirm={handleConfirmMakePrivate}
          roadmapTitle={confirmModalData.roadmap?.title}
          starsCount={confirmModalData.roadmap?.starsCount || 0}
          title="Remove from Explore Page?"
          description="Are you sure you want to unshare this roadmap from the community Explore page? Other learners won't be able to discover or clone your roadmap."
          rewardNotice="In future updates, creators whose roadmaps earn stars will be rewarded with exclusive perks, verified creator badges, and platform recognition! Keeping it public helps more learners."
          confirmText="Yes, Make Private"
          cancelText="Keep Public & Earn Stars"
        />
      </div>
    </DashboardLayout>
  );
}
