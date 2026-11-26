"use client";

import { useState, useRef, useEffect } from "react";
import RoadmapNode from "./RoadmapNode";
import StageHeader from "./StageHeader";
import NodeDetailPanel from "./NodeDetailPanel";
import { Trophy } from "lucide-react";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function RoadmapPath({ roadmap }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const currentRef = useRef(null);
  const { updateNodeStatus } = useRoadmaps();

  // Group nodes by stage
  const stageGroups = roadmap.stages.map((stage) => ({
    stage,
    nodes: roadmap.nodes.filter((n) => n.stageId === stage.id),
  }));

  // Scroll to current node on mount
  useEffect(() => {
    if (currentRef.current) {
      currentRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, []);

  const selectedStage = selectedNode
    ? roadmap.stages.find((s) => s.id === selectedNode.stageId)
    : null;

  // Determine connector state between two nodes
  const getConnectorStyle = (prevNode, nextNode) => {
    if (prevNode.status === "completed" && nextNode.status === "completed") {
      return {
        background: "var(--node-completed)",
        opacity: 0.5,
      };
    }
    if (
      prevNode.status === "completed" &&
      (nextNode.status === "current" || nextNode.status === "available")
    ) {
      return {
        background: "linear-gradient(to bottom, var(--node-completed), var(--accent-primary))",
        opacity: 0.6,
      };
    }
    if (prevNode.status === "current") {
      return {
        background: "var(--accent-primary)",
        opacity: 0.3,
      };
    }
    return {
      background: "var(--border-subtle)",
      opacity: 0.3,
    };
  };

  return (
    <div className="relative">
      {/* The winding path */}
      <div className="relative max-w-2xl mx-auto">
        {stageGroups.map((group, stageIdx) => (
          <div key={group.stage.id}>
            {/* Stage header */}
            <StageHeader stage={group.stage} index={stageIdx} />

            {/* Nodes in this stage */}
            <div className="relative py-2">
              {group.nodes.map((node, nodeIdx) => {
                // Calculate global index for animation delay
                const globalIdx =
                  stageGroups
                    .slice(0, stageIdx)
                    .reduce((sum, g) => sum + g.nodes.length, 0) + nodeIdx;

                // Alternate positions: snake pattern within each stage
                const positionInStage = nodeIdx;
                const isLeft = positionInStage % 2 === 0;
                const position = isLeft ? "left" : "right";

                // Offset for the winding effect
                const offsetX = isLeft ? "0%" : "45%";

                const isCurrent = node.status === "current";
                const isLast = nodeIdx === group.nodes.length - 1;
                const prevNode = nodeIdx > 0 ? group.nodes[nodeIdx - 1] : null;

                return (
                  <div key={node.id}>
                    {/* Connector line from previous node */}
                    {nodeIdx > 0 && (
                      <div className="flex justify-center py-1">
                        <div className="relative h-8 w-px flex items-center justify-center">
                          {/* Vertical connector */}
                          <div
                            className="absolute w-0.5 h-full rounded-full"
                            style={{
                              ...getConnectorStyle(prevNode, node),
                              left: "50%",
                              transform: "translateX(-50%)",
                            }}
                          />
                          {/* Horizontal offset connector for winding effect */}
                          {prevNode && (positionInStage % 2 !== (positionInStage - 1) % 2) && (
                            <div
                              className="absolute h-0.5 rounded-full"
                              style={{
                                ...getConnectorStyle(prevNode, node),
                                width: "60px",
                                top: "50%",
                                left: isLeft ? "0" : "-60px",
                              }}
                            />
                          )}
                        </div>
                      </div>
                    )}

                    {/* Node row */}
                    <div
                      ref={isCurrent ? currentRef : null}
                      className="relative"
                      style={{
                        paddingLeft: isLeft ? "5%" : "0",
                        paddingRight: isLeft ? "0" : "5%",
                        marginLeft: isLeft ? "0" : "auto",
                        maxWidth: "75%",
                        marginRight: isLeft ? "auto" : "0",
                      }}
                    >
                      <RoadmapNode
                        node={node}
                        index={globalIdx}
                        position={position}
                        onClick={setSelectedNode}
                      />
                    </div>

                    {/* Connector line to next node or next stage */}
                    {isLast && stageIdx < stageGroups.length - 1 && (
                      <div className="flex justify-center py-1">
                        <div
                          className="w-0.5 h-10 rounded-full"
                          style={{
                            background: "var(--border-subtle)",
                            opacity: 0.4,
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Completion badge at the bottom */}
        <div className="flex justify-center pt-6 pb-10">
          <div
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border shadow-sm"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <Trophy className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-semibold text-[var(--text-secondary)]">
              Skill Mastery
            </span>
          </div>
        </div>
      </div>

      {/* Node detail panel */}
      {selectedNode && (
        <NodeDetailPanel
          node={selectedNode}
          stage={selectedStage}
          roadmapId={roadmap.id}
          onClose={() => setSelectedNode(null)}
          onMarkComplete={(nodeId) => {
            updateNodeStatus(roadmap.id, nodeId, "completed");
            setSelectedNode((prev) => (prev ? { ...prev, status: "completed" } : null));
          }}
        />
      )}
    </div>
  );
}
