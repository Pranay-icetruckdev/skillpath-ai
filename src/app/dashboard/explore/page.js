"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Loader2, X } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function ExplorePage() {
  const { user } = useAuth();
  const {
    roadmaps: userRoadmaps,
    fetchExploreRoadmaps,
    cloneRoadmapToMyRoadmaps,
  } = useRoadmaps();

  const [exploreRoadmaps, setExploreRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [cloningId, setCloningId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function loadExplore() {
      setLoading(true);
      try {
        const data = await fetchExploreRoadmaps();
        if (isMounted) {
          setExploreRoadmaps(data);
        }
      } catch (err) {
        console.error("Failed to load explore roadmaps:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadExplore();
    return () => {
      isMounted = false;
    };
  }, [fetchExploreRoadmaps]);

  const existingLibraryIds = useMemo(() => {
    const ids = new Set();
    for (const r of userRoadmaps) {
      ids.add(r.id);
      if (r.clonedFromId) ids.add(r.clonedFromId);
    }
    return ids;
  }, [userRoadmaps]);

  const filteredRoadmaps = useMemo(() => {
    return exploreRoadmaps
      .filter((r) => {
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          r.title.toLowerCase().includes(q) ||
          (r.shortDescription || r.description || "")
            .toLowerCase()
            .includes(q) ||
          (r.creator?.username || "").toLowerCase().includes(q) ||
          (r.creator?.fullName || "").toLowerCase().includes(q);

        const matchesLevel =
          selectedLevel === "all" ||
          (r.level || "beginner").toLowerCase() === selectedLevel.toLowerCase();

        return matchesSearch && matchesLevel;
      })
      .sort((a, b) => {
        if (sortBy === "popular") {
          return (b.starsCount || 0) - (a.starsCount || 0);
        }
        if (sortBy === "newest") {
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
        if (sortBy === "topics") {
          return (b.totalCount || 0) - (a.totalCount || 0);
        }
        return 0;
      });
  }, [exploreRoadmaps, searchQuery, selectedLevel, sortBy]);

  const handleAddToMyRoadmaps = async (roadmap) => {
    if (!user) {
      alert("Please sign in to add roadmaps to your library!");
      return;
    }

    setCloningId(roadmap.id);
    try {
      await cloneRoadmapToMyRoadmaps(roadmap);

      setExploreRoadmaps((prev) =>
        prev.map((r) =>
          r.id === roadmap.id
            ? { ...r, starsCount: (r.starsCount || 0) + 1 }
            : r
        )
      );

      setToastMessage({
        title: `Added "${roadmap.title}" to My Roadmaps`,
        detail: "Awarded 1 community star to the creator.",
      });

      setTimeout(() => {
        setToastMessage(null);
      }, 4000);
    } catch (err) {
      alert("Failed to add roadmap: " + err.message);
    } finally {
      setCloningId(null);
    }
  };

  const levelOptions = [
    { id: "all", label: "All Levels" },
    { id: "beginner", label: "Beginner" },
    { id: "intermediate", label: "Intermediate" },
    { id: "advanced", label: "Advanced" },
  ];

  const trendingRoadmaps = useMemo(() => {
    return [...exploreRoadmaps]
      .sort((a, b) => (b.starsCount || 0) - (a.starsCount || 0))
      .slice(0, 3);
  }, [exploreRoadmaps]);

  const hasActiveFilters = Boolean(searchQuery) || selectedLevel !== "all";

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-10 space-y-6">
        {/* Floating Clone Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              role="status"
              aria-live="polite"
              className="fixed top-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden shadow-2xl shadow-black/50"
            >
              <div className="h-[2px] w-full bg-[#E05A3A]" />
              <div className="p-4 flex items-start gap-3">
                <div className="w-8 h-8 rounded-md bg-[#D4A14A]/12 border border-[#D4A14A]/30 text-[#D4A14A] flex items-center justify-center shrink-0">
                  <Icon.Star className="w-4 h-4" filled />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13.5px] font-semibold text-[#F2F0EA] leading-snug">
                    {toastMessage.title}
                  </p>
                  <p className="text-[12px] text-[#9B9993] mt-0.5">
                    {toastMessage.detail}
                  </p>
                  <Link
                    href="/dashboard/roadmaps"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-[#E05A3A] hover:underline mt-2"
                  >
                    View in My Roadmaps
                    <Icon.ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
                <button
                  type="button"
                  onClick={() => setToastMessage(null)}
                  aria-label="Dismiss notification"
                  className="p-1 rounded-sm text-[#6C6A65] hover:text-[#F2F0EA] hover:bg-[#1C1F24] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-[#E05A3A]/12 border border-[#E05A3A]/30 font-mono-tech text-[11px] text-[#E05A3A] mb-2">
              <Icon.Explore className="w-3.5 h-3.5" />
              Community Skill Catalog
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
              Explore Roadmaps
            </h1>
            <p className="text-[13.5px] text-[#9B9993] mt-1 leading-relaxed">
              Discover verified skill architectures created by community learners. Add any roadmap directly to your personal library and start mastering skills.
            </p>
          </div>

          <Link href="/dashboard/create" className="shrink-0">
            <Button size="md" variant="secondary">
              <Icon.Plus className="w-4 h-4 text-[#E05A3A]" />
              Generate Your Own Path
            </Button>
          </Link>
        </div>

        {/* Featured Container: MOST POPULAR SKILL PATHS */}
        {trendingRoadmaps.length > 0 && !searchQuery && selectedLevel === "all" && (
          <div className="p-5 rounded-lg bg-[#15171A] border border-[#262930] space-y-4">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-wider text-[#E05A3A] uppercase">
              <Icon.Trend className="w-4 h-4" />
              Most Popular Skill Paths
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trendingRoadmaps.map((r, i) => {
                const isAlreadyInLib = existingLibraryIds.has(r.id);
                const isCloning = cloningId === r.id;
                return (
                  <div
                    key={r.id}
                    className="p-4 rounded-md bg-[#121418] border border-[#262930] hover:border-[#363A44] transition-colors flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#E05A3A]">
                          #{i + 1} TRENDING
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-[#D4A14A]">
                          <Icon.Star className="w-3 h-3" filled />
                          {r.starsCount || 0}
                        </span>
                      </div>
                      <Link href={`/roadmap/${r.id}`}>
                        <h3 className="text-[14.5px] font-semibold text-[#F2F0EA] hover:text-[#E05A3A] transition-colors line-clamp-1">
                          {r.title}
                        </h3>
                      </Link>
                      <p className="text-[12.5px] text-[#9B9993] line-clamp-2 mt-1 leading-relaxed">
                        {r.shortDescription || r.description}
                      </p>
                    </div>
                    <div className="pt-2.5 border-t border-[#262930] flex items-center justify-between font-mono-tech text-[11px]">
                      <span className="text-[#6C6A65]">
                        {r.totalCount || 0} topics
                      </span>
                      {isAlreadyInLib ? (
                        <span className="inline-flex items-center gap-1 text-[#10B981]">
                          <Icon.Check className="w-3 h-3" /> In Library
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToMyRoadmaps(r)}
                          disabled={isCloning}
                          className="inline-flex items-center gap-1 text-[#E05A3A] hover:underline disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                          {isCloning ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Adding...
                            </>
                          ) : (
                            "+ Add to Library"
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Search, Filter & Sort Controls */}
        <div className="p-2.5 rounded-lg bg-[#15171A] border border-[#262930] flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Icon.Search className="w-4 h-4 text-[#6C6A65] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search community roadmaps by skill, keywords, or creator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-md bg-[#0E0F11] border border-[#262930] focus:border-[#E05A3A] outline-none text-[13px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 overflow-x-auto">
              {levelOptions.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSelectedLevel(level.id)}
                  className={`px-3 py-1.5 rounded-md text-[12px] whitespace-nowrap transition-colors cursor-pointer ${
                    selectedLevel === level.id
                      ? "bg-[#E05A3A] text-[#0E0F11] font-semibold"
                      : "text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24] font-medium"
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort community roadmaps"
              className="px-3 py-1.5 rounded-md bg-[#0E0F11] border border-[#262930] focus:border-[#E05A3A] text-[12px] text-[#F2F0EA] outline-none cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
              <option value="topics">Most Topics</option>
            </select>
          </div>
        </div>

        {/* Explore Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden animate-pulse flex flex-col justify-between"
              >
                <div className="h-[2px] w-full bg-[#262930]" />
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-4 w-16 rounded-sm bg-[#1C1F24]" />
                    <div className="h-4 w-12 rounded-sm bg-[#1C1F24]" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-5 w-3/4 rounded-sm bg-[#1C1F24]" />
                    <div className="h-3.5 w-full rounded-sm bg-[#1C1F24]" />
                    <div className="h-3.5 w-2/3 rounded-sm bg-[#1C1F24]" />
                  </div>
                  <div className="flex items-center gap-4 pt-1">
                    <div className="h-3 w-16 rounded-sm bg-[#1C1F24]" />
                    <div className="h-3 w-16 rounded-sm bg-[#1C1F24]" />
                  </div>
                </div>
                <div className="px-5 py-3.5 border-t border-[#262930] bg-[#121418]/40 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#1C1F24]" />
                    <div className="h-3 w-20 rounded-sm bg-[#1C1F24]" />
                  </div>
                  <div className="h-7 w-24 rounded-md bg-[#1C1F24]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredRoadmaps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRoadmaps.map((roadmap, index) => {
              const isAlreadyInLib = existingLibraryIds.has(roadmap.id);
              const isCloning = cloningId === roadmap.id;
              const isOwner = user && roadmap.userId === user.id;
              const creatorName =
                roadmap.creator?.fullName ||
                roadmap.creator?.username ||
                "Community Learner";
              const creatorInitial = (creatorName[0] || "C").toUpperCase();

              return (
                <motion.div
                  key={roadmap.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.3 }}
                  className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="h-[2px] w-full bg-[#E05A3A]" />

                    <div className="p-5 space-y-4">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="font-mono-tech text-[10px] uppercase px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                            {roadmap.level || "Beginner"}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] px-2 py-0.5 rounded-sm bg-[#D4A14A]/10 border border-[#D4A14A]/30 text-[#D4A14A]">
                            <Icon.Star className="w-3 h-3" filled />
                            {roadmap.starsCount || 0}
                          </span>
                        </div>

                        <Link href={`/roadmap/${roadmap.id}`}>
                          <h3 className="text-[15.5px] font-semibold text-[#F2F0EA] hover:text-[#E05A3A] transition-colors line-clamp-1 mb-1.5">
                            {roadmap.title}
                          </h3>
                        </Link>
                        <p className="text-[13px] text-[#9B9993] line-clamp-2 leading-relaxed">
                          {roadmap.shortDescription || roadmap.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 font-mono-tech text-[11px] text-[#6C6A65]">
                        <span className="inline-flex items-center gap-1">
                          <Icon.Book className="w-3.5 h-3.5" />
                          {roadmap.totalCount || 0} Topics
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Icon.Clock className="w-3.5 h-3.5" />~
                          {roadmap.estimatedWeeks || 4} weeks
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-3.5 border-t border-[#262930] bg-[#121418]/40 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-[#E05A3A] text-[#0E0F11] text-[11px] font-bold flex items-center justify-center shrink-0">
                        {creatorInitial}
                      </div>
                      <span className="text-[12px] text-[#9B9993] truncate">
                        {isOwner ? "You (Creator)" : creatorName}
                      </span>
                    </div>

                    {isAlreadyInLib ? (
                      <Link
                        href={`/roadmap/${roadmap.id}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium border bg-[#10B981]/12 border-[#10B981]/30 text-[#10B981] hover:bg-[#10B981]/20 transition-colors shrink-0"
                      >
                        <Icon.Check className="w-3 h-3" /> In Library
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleAddToMyRoadmaps(roadmap)}
                        disabled={isCloning}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11.5px] font-medium border bg-[#1C1F24] border-[#363A44] text-[#F2F0EA] hover:border-[#E05A3A] hover:text-[#E05A3A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                      >
                        {isCloning ? (
                          <>
                            <Loader2 className="w-3 h-3 animate-spin" />
                            Adding...
                          </>
                        ) : (
                          <>
                            <Icon.Plus className="w-3 h-3" />
                            Add to Library
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg bg-[#15171A] border border-[#262930] p-12 text-center">
            <div className="w-11 h-11 mx-auto rounded-md bg-[#E05A3A]/12 border border-[#E05A3A]/30 flex items-center justify-center mb-4">
              <Icon.Explore className="w-5 h-5 text-[#E05A3A]" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-[#F2F0EA] mb-2">
              No roadmaps found
            </h3>
            <p className="text-[13.5px] text-[#9B9993] max-w-md mx-auto mb-6 leading-relaxed">
              {searchQuery
                ? `No public roadmaps matched "${searchQuery}". Try another search term or filter, or generate a custom path.`
                : hasActiveFilters
                ? "No public roadmaps match the selected level filter. Try switching filters or generate your own path."
                : "No community roadmaps have been shared yet. Be the first to create and share one!"}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {hasActiveFilters && (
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
              )}
              <Link href="/dashboard/create">
                <Button size="md">
                  <Icon.Plus className="w-4 h-4" />
                  Generate New Roadmap
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
