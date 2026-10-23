"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import {
  Search,
  Compass,
  Star,
  BookOpen,
  Clock,
  Plus,
  Check,
  TrendingUp,
  Sparkles,
  ArrowRight,
  Filter,
  CheckCircle2,
  Layers,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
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
  const [sortBy, setSortBy] = useState("popular"); // 'popular' | 'newest' | 'topics'
  const [cloningId, setCloningId] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Load explore roadmaps on mount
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

  // Set of roadmap IDs already in the user's personal library (or cloned from)
  const existingLibraryIds = useMemo(() => {
    const ids = new Set();
    for (const r of userRoadmaps) {
      ids.add(r.id);
      if (r.clonedFromId) ids.add(r.clonedFromId);
    }
    return ids;
  }, [userRoadmaps]);

  // Filter and sort roadmaps
  const filteredRoadmaps = useMemo(() => {
    return exploreRoadmaps
      .filter((r) => {
        const matchesSearch =
          r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (r.shortDescription || r.description || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          (r.creator?.username || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          (r.creator?.fullName || "")
            .toLowerCase()
            .includes(searchQuery.toLowerCase());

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

  // Handle cloning to My Roadmaps
  const handleAddToMyRoadmaps = async (roadmap) => {
    if (!user) {
      alert("Please sign in to add roadmaps to your library!");
      return;
    }

    setCloningId(roadmap.id);
    try {
      await cloneRoadmapToMyRoadmaps(roadmap);

      // Increment star count in local explore list for immediate visual delight
      setExploreRoadmaps((prev) =>
        prev.map((r) =>
          r.id === roadmap.id
            ? { ...r, starsCount: (r.starsCount || 0) + 1 }
            : r
        )
      );

      setToastMessage({
        title: `Added "${roadmap.title}" to My Roadmaps!`,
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

  // Top 3 community trending roadmaps
  const trendingRoadmaps = useMemo(() => {
    return [...exploreRoadmaps]
      .sort((a, b) => (b.starsCount || 0) - (a.starsCount || 0))
      .slice(0, 3);
  }, [exploreRoadmaps]);

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8">
        {/* Floating Toast Notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-6 right-6 z-50 p-4 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--accent-primary)] shadow-[var(--shadow-elevated)] flex items-start gap-3 max-w-sm"
            >
              <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)] text-neutral-950 flex items-center justify-center flex-shrink-0 shadow-sm">
                <Star className="w-4 h-4 fill-neutral-950 text-neutral-950" />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  {toastMessage.title}
                </p>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {toastMessage.detail}
                </p>
                <Link
                  href="/dashboard/roadmaps"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline mt-2"
                >
                  View in My Roadmaps →
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/20 text-xs font-semibold text-[var(--accent-primary)] mb-2.5">
              <Compass className="w-3.5 h-3.5" />
              Community Skill Catalog
            </div>
            <h1 className="font-display text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
              Explore Roadmaps
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-xl">
              Discover verified skill architectures created by community learners. Add any roadmap directly to your personal library and start mastering skills.
            </p>
          </div>

          <Link href="/dashboard/create">
            <Button size="md" variant="secondary">
              <Plus className="w-4 h-4 mr-1" />
              Generate Your Own Path
            </Button>
          </Link>
        </div>

        {/* Featured / Most Popular Highlight Banner */}
        {trendingRoadmaps.length > 0 && !searchQuery && selectedLevel === "all" && (
          <div className="mb-10 p-5 lg:p-6 rounded-[var(--radius-xl)] bg-gradient-to-r from-amber-500/10 via-[var(--bg-secondary)] to-[var(--bg-secondary)] border border-[var(--accent-primary)]/30">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-[var(--accent-primary)]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                Most Popular Skill Paths
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trendingRoadmaps.map((r, i) => {
                const isAlreadyInLib = existingLibraryIds.has(r.id);
                return (
                  <div
                    key={r.id}
                    className="p-4 rounded-[var(--radius-lg)] bg-[var(--bg-tertiary)]/70 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/40 transition-colors flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20">
                          #{i + 1} Trending
                        </span>
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{r.starsCount || 0}</span>
                        </div>
                      </div>
                      <Link href={`/roadmap/${r.id}`}>
                        <h4 className="font-display text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors line-clamp-1 mb-1">
                          {r.title}
                        </h4>
                      </Link>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 mb-3">
                        {r.shortDescription || r.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                      <span className="text-[var(--text-tertiary)]">
                        {r.totalCount || 0} topics
                      </span>
                      {isAlreadyInLib ? (
                        <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          In Library
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddToMyRoadmaps(r)}
                          disabled={cloningId === r.id}
                          className="text-[11px] font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          + Add to Library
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
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-3.5 rounded-[var(--radius-lg)]">
          {/* Search bar */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Search community roadmaps by skill, keywords, or creator..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Level filters */}
            <div className="flex items-center gap-1 p-1 bg-[var(--bg-tertiary)] rounded-[var(--radius-md)] border border-[var(--border-subtle)]">
              {levelOptions.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setSelectedLevel(level.id)}
                  className={`px-3 py-1 rounded-[var(--radius-sm)] text-xs font-semibold transition-all cursor-pointer ${
                    selectedLevel === level.id
                      ? "bg-[var(--accent-primary)] text-neutral-950 shadow-sm"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-1.5 bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] cursor-pointer"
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
                className="h-64 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] animate-pulse p-6"
              />
            ))}
          </div>
        ) : filteredRoadmaps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRoadmaps.map((roadmap, index) => {
              const isAlreadyInLib = existingLibraryIds.has(roadmap.id);
              const isOwner = user && roadmap.userId === user.id;
              const creatorName =
                roadmap.creator?.fullName ||
                roadmap.creator?.username ||
                "Community Learner";
              const creatorInitial = (creatorName[0] || "C").toUpperCase();

              return (
                <motion.div
                  key={roadmap.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.3 }}
                  className="group rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[var(--border-medium)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Top Accent bar */}
                    <div
                      className="h-[3px] transition-all duration-300 group-hover:h-[4px]"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
                      }}
                    />

                    <div className="p-5">
                      {/* Meta badges row */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                          {roadmap.level || "Beginner"}
                        </span>

                        <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-bold text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{roadmap.starsCount || 0}</span>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <Link href={`/roadmap/${roadmap.id}`}>
                        <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors line-clamp-1 mb-2">
                          {roadmap.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed mb-4">
                        {roadmap.shortDescription || roadmap.description}
                      </p>

                      {/* Key stats row */}
                      <div className="flex items-center gap-4 text-xs text-[var(--text-tertiary)] pt-3 border-t border-[var(--border-subtle)]">
                        <div className="flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                          <span>{roadmap.totalCount || 0} Topics</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          <span>~{roadmap.estimatedWeeks || 4} Weeks</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Creator info + Action */}
                  <div className="p-4 bg-[var(--bg-tertiary)]/40 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    {/* Creator avatar & username */}
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-6 h-6 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-[11px] font-bold text-neutral-950 flex-shrink-0">
                        {creatorInitial}
                      </div>
                      <span className="text-xs text-[var(--text-secondary)] truncate">
                        {isOwner ? "You (Creator)" : creatorName}
                      </span>
                    </div>

                    {/* Add to My Roadmaps CTA */}
                    {isAlreadyInLib ? (
                      <Link href={`/roadmap/${roadmap.id}`}>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors">
                          <Check className="w-3.5 h-3.5" />
                          In Library
                        </span>
                      </Link>
                    ) : (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleAddToMyRoadmaps(roadmap)}
                        disabled={cloningId === roadmap.id}
                      >
                        <Plus className="w-3.5 h-3.5 mr-1" />
                        {cloningId === roadmap.id ? "Adding..." : "Add to Mine"}
                      </Button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-12 text-center">
            <Compass className="w-10 h-10 text-[var(--accent-primary)] mx-auto mb-3" />
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
              No roadmaps found
            </h3>
            <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto mb-6">
              No public roadmaps matched &ldquo;{searchQuery}&rdquo;. Try another search term or filter, or be the first to generate one!
            </p>
            <div className="flex items-center justify-center gap-3">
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
              <Link href="/dashboard/create">
                <Button size="md">
                  <Plus className="w-4 h-4 mr-1" />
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
