"use client";

import { createContext, useContext, useEffect, useState, useCallback, useMemo } from "react";
import { getSupabaseBrowserClient } from "./client";
import { useAuth } from "./auth-context";
import { allRoadmaps as mockRoadmaps, reactRoadmap } from "@/lib/mock-data";

export function computeRoadmapStats(roadmapsList = []) {
  let topicsCompleted = 0;
  let learningTimeMinutes = 0;
  let milestonesReached = 0;

  for (const r of roadmapsList) {
    const nodes = Array.isArray(r.nodes) ? r.nodes : [];
    if (nodes.length > 0) {
      let rMilestones = 0;
      let rCompleted = 0;
      for (const node of nodes) {
        if (node.status === "completed") {
          rCompleted++;
          topicsCompleted++;
          learningTimeMinutes += Number(node.estimatedMinutes) || 45;
          if (
            node.type === "milestone" ||
            node.type === "final" ||
            node.isMilestone
          ) {
            rMilestones++;
          }
        }
      }
      milestonesReached +=
        rMilestones > 0 ? rMilestones : Math.floor(rCompleted / 3);
    } else {
      const count = Number(r.completedCount) || 0;
      topicsCompleted += count;
      learningTimeMinutes += count * 45;
      milestonesReached += Math.floor(count / 3);
    }
  }

  return {
    topicsCompleted,
    learningTimeMinutes,
    milestonesReached,
  };
}

const RoadmapContext = createContext({
  roadmaps: [],
  stats: { topicsCompleted: 0, learningTimeMinutes: 0, milestonesReached: 0 },
  latestRoadmap: null,
  recentRoadmaps: [],
  loading: true,
  fetchRoadmaps: async () => {},
  fetchExploreRoadmaps: async () => [],
  cloneRoadmapToMyRoadmaps: async () => {},
  toggleRoadmapVisibility: async () => {},
  getRoadmapById: () => null,
  createRoadmap: async () => {},
  deleteRoadmap: async () => {},
  clearAllRoadmaps: async () => {},
  seedSampleRoadmaps: async () => {},
});

export function RoadmapProvider({ children }) {
  const { user } = useAuth();
  const [roadmaps, setRoadmaps] = useState([]);
  const [loading, setLoading] = useState(true);

  const stats = useMemo(() => computeRoadmapStats(roadmaps), [roadmaps]);

  const supabase = getSupabaseBrowserClient();

  const fetchRoadmaps = useCallback(async () => {
    await Promise.resolve();
    setLoading(true);

    if (!user || !supabase) {
      // Fallback to sample mock roadmaps for guests/previews
      setRoadmaps(mockRoadmaps);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("roadmaps")
        .select("*")
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (error) {
        console.error("Error fetching roadmaps from Supabase:", error);
        setRoadmaps(mockRoadmaps);
      } else if (data && data.length > 0) {
        // Map database columns to app model
        const formatted = data.map((item) => {
          const nodes = item.nodes || [];
          const completedFromNodes =
            Array.isArray(nodes) && nodes.length > 0
              ? nodes.filter((n) => n.status === "completed").length
              : null;
          const completedCount =
            completedFromNodes !== null
              ? completedFromNodes
              : item.completed_count || 0;
          const totalCount =
            item.total_count ||
            (Array.isArray(nodes) && nodes.length > 0 ? nodes.length : 0);

          return {
            id: item.id,
            userId: item.user_id,
            title: item.title,
            description: item.description,
            shortDescription:
              item.short_description || item.description?.slice(0, 100),
            level: item.level,
            learningStyle: item.learning_style,
            estimatedWeeks: item.estimated_weeks,
            completedCount,
            totalCount,
            currentNodeId: item.current_node_id,
            stages: item.stages || [],
            nodes,
            isFavorite: item.is_favorite || false,
            isPublic: item.is_public ?? true,
            starsCount: item.stars_count || 0,
            clonedFromId: item.cloned_from_id || null,
            createdAt: item.created_at,
            updatedAt: item.updated_at,
          };
        });
        setRoadmaps(formatted);

        // Sync with user profile metrics asynchronously in database
        if (user && supabase) {
          const computed = computeRoadmapStats(formatted);
          supabase
            .from("profiles")
            .update({
              topics_completed: computed.topicsCompleted,
              learning_time_minutes: computed.learningTimeMinutes,
              updated_at: new Date().toISOString(),
            })
            .eq("id", user.id)
            .then(() => {});
        }
      } else {
        // User has no roadmaps in Supabase yet
        setRoadmaps([]);
      }
    } catch (err) {
      console.error("Exception fetching roadmaps:", err);
      setRoadmaps(mockRoadmaps);
    } finally {
      setLoading(false);
    }
  }, [user, supabase]);

  useEffect(() => {
    let isMounted = true;
    Promise.resolve().then(() => {
      if (isMounted) {
        fetchRoadmaps();
      }
    });
    return () => {
      isMounted = false;
    };
  }, [fetchRoadmaps]);

  const getRoadmapById = useCallback(
    (id) => {
      const found = roadmaps.find((r) => r.id === id);
      if (found) return found;
      if (id === "roadmap-react") return reactRoadmap;
      return null;
    },
    [roadmaps]
  );

  const createRoadmap = async (roadmapData) => {
    const payload = {
      title: roadmapData.title,
      description: roadmapData.description || "",
      short_description:
        roadmapData.shortDescription ||
        roadmapData.description?.slice(0, 120) ||
        "",
      level: roadmapData.level || "beginner",
      learning_style: roadmapData.learningStyle || "mixed",
      estimated_weeks: String(roadmapData.estimatedWeeks || "4"),
      completed_count: roadmapData.completedCount || 0,
      total_count:
        roadmapData.totalCount ||
        (roadmapData.nodes ? roadmapData.nodes.length : 0),
      current_node_id:
        roadmapData.currentNodeId || (roadmapData.nodes?.[0]?.id || null),
      stages: roadmapData.stages || [],
      nodes: roadmapData.nodes || [],
      updated_at: new Date().toISOString(),
    };

    if (user && supabase) {
      payload.user_id = user.id;

      const { data, error } = await supabase
        .from("roadmaps")
        .insert(payload)
        .select()
        .single();

      if (error) {
        console.error("Error creating roadmap in Supabase:", error);
        throw error;
      }

      const formatted = {
        id: data.id,
        title: data.title,
        description: data.description,
        shortDescription: data.short_description,
        level: data.level,
        learningStyle: data.learning_style,
        estimatedWeeks: data.estimated_weeks,
        completedCount: data.completed_count,
        totalCount: data.total_count,
        currentNodeId: data.current_node_id,
        stages: data.stages,
        nodes: data.nodes,
        isFavorite: data.is_favorite,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };

      setRoadmaps((prev) => [formatted, ...prev]);
      return formatted;
    } else {
      // Local state fallback
      const localRoadmap = {
        id: `local-${Date.now()}`,
        ...roadmapData,
        createdAt: new Date().toISOString(),
      };
      setRoadmaps((prev) => [localRoadmap, ...prev]);
      return localRoadmap;
    }
  };

  const deleteRoadmap = async (id) => {
    if (user && supabase) {
      const { error } = await supabase
        .from("roadmaps")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error deleting roadmap from Supabase:", error);
        throw error;
      }
    }

    setRoadmaps((prev) => {
      const remaining = prev.filter((r) => r.id !== id);
      if (user && supabase) {
        const remainingStats = computeRoadmapStats(remaining);
        supabase
          .from("profiles")
          .update({
            topics_completed: remainingStats.topicsCompleted,
            learning_time_minutes: remainingStats.learningTimeMinutes,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id)
          .then(() => {});
      }
      return remaining;
    });
  };

  const updateNodeStatus = async (roadmapId, nodeId, newStatus) => {
    let nextCalculatedStats = null;

    setRoadmaps((prevRoadmaps) => {
      const nextRoadmaps = prevRoadmaps.map((r) => {
        if (r.id !== roadmapId) return r;

        let currentNodeId = r.currentNodeId;
        const updatedNodes = (r.nodes || []).map((node) => ({ ...node }));

        const targetIdx = updatedNodes.findIndex((n) => n.id === nodeId);
        if (targetIdx !== -1) {
          const oldStatus = updatedNodes[targetIdx].status;
          updatedNodes[targetIdx].status = newStatus;

          if (newStatus === "completed" && oldStatus !== "completed") {
            if (targetIdx + 1 < updatedNodes.length) {
              if (updatedNodes[targetIdx + 1].status !== "completed") {
                updatedNodes[targetIdx + 1].status = "current";
                currentNodeId = updatedNodes[targetIdx + 1].id;
              }
            }
          }
        }

        const completedCount = updatedNodes.filter(
          (n) => n.status === "completed"
        ).length;

        const updatedRoadmap = {
          ...r,
          nodes: updatedNodes,
          completedCount,
          currentNodeId,
        };

        if (user && supabase) {
          supabase
            .from("roadmaps")
            .update({
              nodes: updatedNodes,
              completed_count: completedCount,
              current_node_id: currentNodeId,
              updated_at: new Date().toISOString(),
            })
            .eq("id", roadmapId)
            .then(() => {});
        }

        return updatedRoadmap;
      });

      nextCalculatedStats = computeRoadmapStats(nextRoadmaps);
      return nextRoadmaps;
    });

    if (nextCalculatedStats && user && supabase) {
      try {
        await supabase
          .from("profiles")
          .update({
            topics_completed: nextCalculatedStats.topicsCompleted,
            learning_time_minutes: nextCalculatedStats.learningTimeMinutes,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id);
      } catch (err) {
        console.error("Error updating profile stats in Supabase:", err);
      }
    }
  };

  const clearAllRoadmaps = async () => {
    if (user && supabase) {
      const { error } = await supabase
        .from("roadmaps")
        .delete()
        .eq("user_id", user.id);

      if (error) {
        console.error("Error clearing all roadmaps from Supabase:", error);
        throw error;
      }
    }

    setRoadmaps([]);
    if (user && supabase) {
      supabase
        .from("profiles")
        .update({
          topics_completed: 0,
          learning_time_minutes: 0,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .then(() => {});
    }
  };

  const seedSampleRoadmaps = async () => {
    if (!user || !supabase) return;

    for (const sample of mockRoadmaps) {
      try {
        await supabase.from("roadmaps").insert({
          user_id: user.id,
          title: sample.title,
          description: sample.description,
          short_description: sample.shortDescription,
          level: sample.level,
          learning_style: sample.learningStyle,
          estimated_weeks: String(sample.estimatedWeeks),
          completed_count: sample.completedCount,
          total_count: sample.totalCount,
          current_node_id: sample.currentNodeId,
          stages: sample.stages || [],
          nodes: sample.nodes || [],
        });
      } catch (e) {
        console.error("Failed seeding roadmap:", e);
      }
    }
    await fetchRoadmaps();
  };

  const fetchExploreRoadmaps = useCallback(async () => {
    if (!supabase) {
      return mockRoadmaps.map((r, i) => ({
        ...r,
        userId: "mock-user",
        isPublic: true,
        starsCount: 15 - i * 2,
        creator: { username: "community_guide", fullName: "SkillPath Mentor", avatarUrl: "" },
      }));
    }

    try {
      // 1. Fetch all roadmaps that are public
      const { data: roadmapsData, error: roadmapsError } = await supabase
        .from("roadmaps")
        .select("*")
        .or("is_public.eq.true,is_public.is.null")
        .order("stars_count", { ascending: false });

      if (roadmapsError) {
        console.error("Error fetching explore roadmaps:", roadmapsError);
        return mockRoadmaps.map((r, i) => ({
          ...r,
          userId: "mock-user",
          isPublic: true,
          starsCount: 15 - i * 2,
          creator: { username: "community_guide", fullName: "SkillPath Mentor", avatarUrl: "" },
        }));
      }

      if (!roadmapsData || roadmapsData.length === 0) {
        return mockRoadmaps.map((r, i) => ({
          ...r,
          userId: "mock-user",
          isPublic: true,
          starsCount: 15 - i * 2,
          creator: { username: "community_guide", fullName: "SkillPath Mentor", avatarUrl: "" },
        }));
      }

      // 2. Fetch profiles for all distinct creators
      const userIds = [
        ...new Set(roadmapsData.map((r) => r.user_id).filter(Boolean)),
      ];

      let profilesMap = {};
      if (userIds.length > 0) {
        try {
          const { data: profilesData } = await supabase
            .from("profiles")
            .select("id, username, full_name, avatar_url")
            .in("id", userIds);

          if (profilesData) {
            profilesData.forEach((p) => {
              profilesMap[p.id] = p;
            });
          }
        } catch (profileErr) {
          console.warn("Could not load creator profiles:", profileErr);
        }
      }

      return roadmapsData.map((item) => {
        const creatorProfile = profilesMap[item.user_id];
        return {
          id: item.id,
          userId: item.user_id,
          title: item.title,
          description: item.description,
          shortDescription:
            item.short_description || item.description?.slice(0, 100),
          level: item.level || "beginner",
          learningStyle: item.learning_style || "mixed",
          estimatedWeeks: item.estimated_weeks || "4",
          completedCount: item.completed_count || 0,
          totalCount:
            item.total_count ||
            (Array.isArray(item.nodes) ? item.nodes.length : 0),
          currentNodeId: item.current_node_id,
          stages: item.stages || [],
          nodes: item.nodes || [],
          isPublic: item.is_public ?? true,
          starsCount: item.stars_count || 0,
          clonedFromId: item.cloned_from_id || null,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          creator: {
            username: creatorProfile?.username || "learner",
            fullName:
              creatorProfile?.full_name ||
              creatorProfile?.username ||
              "Community Learner",
            avatarUrl: creatorProfile?.avatar_url || "",
          },
        };
      });
    } catch (err) {
      console.error("Exception fetching explore roadmaps:", err);
      return mockRoadmaps.map((r, i) => ({
        ...r,
        userId: "mock-user",
        isPublic: true,
        starsCount: 15 - i * 2,
        creator: { username: "community_guide", fullName: "SkillPath Mentor", avatarUrl: "" },
      }));
    }
  }, [supabase]);

  const toggleRoadmapVisibility = async (roadmapId, newIsPublic) => {
    setRoadmaps((prev) =>
      prev.map((r) =>
        r.id === roadmapId ? { ...r, isPublic: newIsPublic } : r
      )
    );

    if (user && supabase) {
      const { error } = await supabase
        .from("roadmaps")
        .update({
          is_public: newIsPublic,
          updated_at: new Date().toISOString(),
        })
        .eq("id", roadmapId)
        .eq("user_id", user.id);

      if (error) {
        console.error("Error updating roadmap visibility:", error);
        throw error;
      }
    }
  };

  const cloneRoadmapToMyRoadmaps = async (sourceRoadmap) => {
    if (!user) {
      throw new Error("Please sign in to add this roadmap to your library.");
    }

    const rawNodes = Array.isArray(sourceRoadmap.nodes)
      ? sourceRoadmap.nodes
      : [];
    const freshNodes = rawNodes.map((node, index) => ({
      ...node,
      status: index === 0 ? "current" : "locked",
    }));

    const payload = {
      title: sourceRoadmap.title,
      description: sourceRoadmap.description || "",
      short_description:
        sourceRoadmap.shortDescription ||
        sourceRoadmap.description?.slice(0, 120) ||
        "",
      level: sourceRoadmap.level || "beginner",
      learning_style: sourceRoadmap.learningStyle || "mixed",
      estimated_weeks: String(sourceRoadmap.estimatedWeeks || "4"),
      completed_count: 0,
      total_count: sourceRoadmap.totalCount || freshNodes.length,
      current_node_id: freshNodes[0]?.id || "node-1",
      stages: sourceRoadmap.stages || [],
      nodes: freshNodes,
      is_public: false,
      stars_count: 0,
      cloned_from_id: sourceRoadmap.id,
      user_id: user.id,
      updated_at: new Date().toISOString(),
    };

    let clonedRoadmap = null;

    if (supabase) {
      const { data, error } = await supabase
        .from("roadmaps")
        .insert(payload)
        .select()
        .single();

      if (error) {
        console.error("Error cloning roadmap in Supabase:", error);
        throw error;
      }

      clonedRoadmap = {
        id: data.id,
        userId: data.user_id,
        title: data.title,
        description: data.description,
        shortDescription: data.short_description,
        level: data.level,
        learningStyle: data.learning_style,
        estimatedWeeks: data.estimated_weeks,
        completedCount: 0,
        totalCount: data.total_count,
        currentNodeId: data.current_node_id,
        stages: data.stages,
        nodes: data.nodes,
        isFavorite: false,
        isPublic: false,
        starsCount: 0,
        clonedFromId: sourceRoadmap.id,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      };

      // Award +1 star to the original roadmap via RPC
      try {
        await supabase.rpc("increment_roadmap_stars", {
          target_roadmap_id: sourceRoadmap.id,
        });
      } catch (e) {
        console.error("Error incrementing star count:", e);
      }
    } else {
      clonedRoadmap = {
        id: `local-clone-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
    }

    setRoadmaps((prev) => [clonedRoadmap, ...prev]);
    return clonedRoadmap;
  };

  const latestRoadmap = roadmaps.length > 0 ? roadmaps[0] : null;
  const recentRoadmaps = roadmaps.slice(0, 4);

  return (
    <RoadmapContext.Provider
      value={{
        roadmaps,
        stats,
        latestRoadmap,
        recentRoadmaps,
        loading,
        fetchRoadmaps,
        fetchExploreRoadmaps,
        cloneRoadmapToMyRoadmaps,
        toggleRoadmapVisibility,
        getRoadmapById,
        createRoadmap,
        updateNodeStatus,
        deleteRoadmap,
        clearAllRoadmaps,
        seedSampleRoadmaps,
      }}
    >
      {children}
    </RoadmapContext.Provider>
  );
}

export function useRoadmaps() {
  const context = useContext(RoadmapContext);
  if (!context) {
    throw new Error("useRoadmaps must be used within a RoadmapProvider");
  }
  return context;
}
