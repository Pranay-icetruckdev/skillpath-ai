"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  Plus,
  Search,
  Filter,
  Trash2,
  Clock,
  BookOpen,
  ArrowRight,
  Sparkles,
  Layers,
  Globe,
  Lock,
  Star,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import ConfirmModal from "@/components/ui/ConfirmModal";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";
import { calcProgress } from "@/lib/utils";

export default function MyRoadmapsPage() {
  const { roadmaps, loading, deleteRoadmap, toggleRoadmapVisibility } =
    useRoadmaps();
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
        (roadmap.level || "beginner").toLowerCase() === selectedLevel.toLowerCase();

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
      // Trigger double-confirmation modal warning about future rewards
      setConfirmModalData({
        isOpen: true,
        roadmap,
      });
    } else {
      // Directly share on explore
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

  const accentColors = [
    "var(--accent-primary)",
    "var(--node-completed)",
    "var(--node-milestone)",
    "var(--accent-secondary)",
  ];

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/20 text-xs font-semibold text-[var(--accent-primary)] mb-2">
              <Layers className="w-3.5 h-3.5" />
              Your Skill Library
            </div>
            <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
              My Roadmaps
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              Explore, manage, and track all your custom learning paths
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Link href="/dashboard/explore">
              <Button variant="secondary" size="lg">
                <Globe className="w-4 h-4 mr-1 text-[var(--accent-primary)]" />
                Explore Community
              </Button>
            </Link>
            <Link href="/dashboard/create">
              <Button size="lg">
                <Plus className="w-4 h-4" />
                Create New
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-3 rounded-[var(--radius-lg)]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search by roadmap name or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {levelOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedLevel(opt.id)}
                className={`px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                  selectedLevel === opt.id
                    ? "bg-[var(--accent-primary)] text-white shadow-sm"
                    : "bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Roadmaps Grid */}
        {filteredRoadmaps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {filteredRoadmaps.map((roadmap, index) => {
              const nodes = Array.isArray(roadmap.nodes) ? roadmap.nodes : [];
              const completedCount =
                nodes.length > 0
                  ? nodes.filter((n) => n.status === "completed").length
                  : roadmap.completedCount || 0;
              const totalCount =
                roadmap.totalCount || (nodes.length > 0 ? nodes.length : 1);
              const progress = calcProgress(completedCount, totalCount);
              const accent = accentColors[index % accentColors.length];
              const isDeleting = deletingId === roadmap.id;

              return (
                <motion.div
                  key={roadmap.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="group rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden transition-all duration-300 hover:border-[var(--border-medium)] hover:shadow-[var(--shadow-elevated)] flex flex-col justify-between"
                >
                  <div>
                    {/* Accent strip */}
                    <div className="h-[3px]" style={{ background: accent }} />

                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                            {roadmap.level || "Beginner"}
                          </span>

                          {/* Explore Visibility & Star Counter */}
                          <button
                            type="button"
                            onClick={(e) => handleToggleVisibility(roadmap, e)}
                            title={
                              roadmap.isPublic !== false
                                ? "Public on Explore — Click to unshare / make private"
                                : "Private — Click to share on Explore page"
                            }
                            className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full transition-all cursor-pointer ${
                              roadmap.isPublic !== false
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20"
                                : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-subtle)] hover:text-[var(--text-secondary)]"
                            }`}
                          >
                            {roadmap.isPublic !== false ? (
                              <>
                                <Globe className="w-2.5 h-2.5 text-amber-400" />
                                <span>Public</span>
                                <span className="inline-flex items-center gap-0.5 ml-1 text-amber-300 font-bold">
                                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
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

                          {index === 0 && (
                            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent-muted)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
                              Latest
                            </span>
                          )}
                        </div>

                        {/* Delete action button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(roadmap.id, roadmap.title);
                          }}
                          disabled={isDeleting}
                          title="Delete this roadmap"
                          className="p-1.5 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <Link href={`/roadmap/${roadmap.id}`}>
                        <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-1.5 group-hover:text-[var(--accent-primary)] transition-colors">
                          {roadmap.title}
                        </h3>
                        <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-2">
                          {roadmap.shortDescription || roadmap.description}
                        </p>
                      </Link>

                      {/* Progress info */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-[var(--text-primary)]">
                          {progress}%
                        </span>
                        <span className="text-xs text-[var(--text-tertiary)] flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5" />
                          {completedCount} / {totalCount} topics
                        </span>
                      </div>
                      <ProgressBar value={progress} size="sm" />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] bg-[var(--bg-tertiary)]/30 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-[var(--text-tertiary)]">
                      <Clock className="w-3.5 h-3.5" />
                      ~{roadmap.estimatedWeeks || 4} weeks
                    </div>

                    <Link
                      href={`/roadmap/${roadmap.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      Open Roadmap
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 px-4 rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[var(--accent-muted)] flex items-center justify-center mb-4">
              <Sparkles className="w-7 h-7 text-[var(--accent-primary)]" />
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
              {searchQuery || selectedLevel !== "all"
                ? "No matching roadmaps found"
                : "No roadmaps created yet"}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto mb-6">
              {searchQuery || selectedLevel !== "all"
                ? "Try clearing your filters or search for another skill."
                : "Create your first learning journey! Our AI will break down any skill into structured progression levels."}
            </p>
            {searchQuery || selectedLevel !== "all" ? (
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
                  <Plus className="w-4 h-4" />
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
