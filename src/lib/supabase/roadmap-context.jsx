"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getSupabaseBrowserClient } from "./client";
import { useAuth } from "./auth-context";
import { allRoadmaps as mockRoadmaps, reactRoadmap } from "@/lib/mock-data";

const RoadmapContext = createContext({
  roadmaps: [],
  latestRoadmap: null,
  recentRoadmaps: [],
  loading: true,
  fetchRoadmaps: async () => {},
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
        const formatted = data.map((item) => ({
          id: item.id,
          title: item.title,
          description: item.description,
          shortDescription: item.short_description || item.description?.slice(0, 100),
          level: item.level,
          learningStyle: item.learning_style,
          estimatedWeeks: item.estimated_weeks,
          completedCount: item.completed_count || 0,
          totalCount: item.total_count || 0,
          currentNodeId: item.current_node_id,
          stages: item.stages || [],
          nodes: item.nodes || [],
          isFavorite: item.is_favorite || false,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
        }));
        setRoadmaps(formatted);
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
      short_description: roadmapData.shortDescription || roadmapData.description?.slice(0, 120) || "",
      level: roadmapData.level || "beginner",
      learning_style: roadmapData.learningStyle || "mixed",
      estimated_weeks: String(roadmapData.estimatedWeeks || "4"),
      completed_count: roadmapData.completedCount || 0,
      total_count: roadmapData.totalCount || (roadmapData.nodes ? roadmapData.nodes.length : 0),
      current_node_id: roadmapData.currentNodeId || (roadmapData.nodes?.[0]?.id || null),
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

    setRoadmaps((prev) => prev.filter((r) => r.id !== id));
  };

  const updateNodeStatus = async (roadmapId, nodeId, newStatus) => {
    setRoadmaps((prevRoadmaps) => {
      return prevRoadmaps.map((r) => {
        if (r.id !== roadmapId) return r;

        let completedCount = r.completedCount || 0;
        let currentNodeId = r.currentNodeId;

        const updatedNodes = (r.nodes || []).map((node) => ({ ...node }));

        const targetIdx = updatedNodes.findIndex((n) => n.id === nodeId);
        if (targetIdx !== -1) {
          const oldStatus = updatedNodes[targetIdx].status;
          updatedNodes[targetIdx].status = newStatus;

          if (newStatus === "completed" && oldStatus !== "completed") {
            completedCount += 1;
            if (targetIdx + 1 < updatedNodes.length) {
              if (updatedNodes[targetIdx + 1].status !== "completed") {
                updatedNodes[targetIdx + 1].status = "current";
                currentNodeId = updatedNodes[targetIdx + 1].id;
              }
            }
          }
        }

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
    });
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

  const latestRoadmap = roadmaps.length > 0 ? roadmaps[0] : null;
  const recentRoadmaps = roadmaps.slice(0, 4);

  return (
    <RoadmapContext.Provider
      value={{
        roadmaps,
        latestRoadmap,
        recentRoadmaps,
        loading,
        fetchRoadmaps,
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
