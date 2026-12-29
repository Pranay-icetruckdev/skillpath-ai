"use client";

import { useState, useRef, useEffect } from "react";
import { Trophy } from "lucide-react";
import RoadmapNode from "./RoadmapNode";
import StageHeader from "./StageHeader";
import NodeDetailPanel from "./NodeDetailPanel";
import { Icon } from "@/components/ui/EditorialIcons";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function RoadmapPath({ roadmap }) {
  const [selectedNode, setSelectedNode] = useState(null);
  const currentRef = useRef(null);
  const { updateNodeStatus } = useRoadmaps();

  const stages = Array.isArray(roadmap?.stages) ? roadmap.stages : [];
  const allNodes = Array.isArray(roadmap?.nodes) ? roadmap.nodes : [];

  // Group nodes by stage
  const stageGroups = stages.map((stage) => ({
    stage,
    nodes: allNodes.filter((n) => n.stageId === stage.id),
  }));

  const isAllCompleted =
    allNodes.length > 0 && allNodes.every((n) => n.status === "completed");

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
    ? stages.find((s) => s.id === selectedNode.stageId)
    : null;

  // Crisp hairline connector color/style between two nodes
  const getConnectorBackground = (prevNode, nextNode) => {
    if (!prevNode || !nextNode) return "#262930";
    if (prevNode.status === "completed" && nextNode.status === "completed") {
      return "#10B981";
    }
    if (
      prevNode.status === "completed" &&
      (nextNode.status === "current" || nextNode.status === "available")
    ) {
      return "linear-gradient(to bottom, #10B981, #E05A3A)";
    }
    if (prevNode.status === "current") {
      return "#E05A3A";
    }
    return "#262930";
  };

  return (
    <div className="relative rounded-lg border border-[#262930] bg-[#0E0F11] bg-blueprint-dots px-4 sm:px-8 py-6">
      {/* Subtle architectural winding path */}
      <div className="relative max-w-2xl mx-auto">
        {stageGroups.map((group, stageIdx) => {
          const lastNodeInStage = group.nodes[group.nodes.length - 1];
          const firstNodeNextStage =
            stageIdx < stageGroups.length - 1
              ? stageGroups[stageIdx + 1].nodes[0]
              : null;

          return (
            <div key={group.stage.id}>
              {/* Stage header */}
              <StageHeader stage={group.stage} index={stageIdx} />

              {/* Nodes in this stage */}
              <div className="relative py-2">
                {group.nodes.map((node, nodeIdx) => {
                  const globalIdx =
                    stageGroups
                      .slice(0, stageIdx)
                      .reduce((sum, g) => sum + g.nodes.length, 0) + nodeIdx;

                  const isLeft = nodeIdx % 2 === 0;
                  const position = isLeft ? "left" : "right";
                  const isCurrent = node.status === "current";
                  const isLast = nodeIdx === group.nodes.length - 1;
                  const prevNode = nodeIdx > 0 ? group.nodes[nodeIdx - 1] : null;

                  return (
                    <div key={node.id}>
                      {/* Orthogonal hairline step connector from previous node */}
                      {nodeIdx > 0 && (
                        <div className="relative h-10 w-full" aria-hidden="true">
                          {/* Upper vertical drop from previous node side */}
                          <div
                            className="absolute w-px h-1/2 top-0"
                            style={{
                              left: isLeft ? "calc(96% - 22px)" : "calc(4% + 22px)",
                              background:
                                prevNode?.status === "completed"
                                  ? "#10B981"
                                  : prevNode?.status === "current"
                                  ? "#E05A3A"
                                  : "#262930",
                            }}
                          />
                          {/* Horizontal hairline bridge */}
                          <div
                            className="absolute h-px top-1/2"
                            style={{
                              left: "calc(4% + 22px)",
                              right: "calc(4% + 22px)",
                              background:
                                prevNode?.status === "completed" &&
                                node.status === "completed"
                                  ? "#10B981"
                                  : prevNode?.status === "completed" &&
                                    (node.status === "current" ||
                                      node.status === "available")
                                  ? `linear-gradient(${isLeft ? "to left" : "to right"}, #10B981, #E05A3A)`
                                  : prevNode?.status === "current"
                                  ? "#E05A3A"
                                  : "#262930",
                            }}
                          />
                          {/* Lower vertical drop into current node side */}
                          <div
                            className="absolute w-px h-1/2 bottom-0"
                            style={{
                              left: isLeft ? "calc(4% + 22px)" : "calc(96% - 22px)",
                              background:
                                prevNode?.status === "completed" &&
                                node.status === "completed"
                                  ? "#10B981"
                                  : prevNode?.status === "completed" &&
                                    (node.status === "current" ||
                                      node.status === "available")
                                  ? "#E05A3A"
                                  : prevNode?.status === "current"
                                  ? "#E05A3A"
                                  : "#262930",
                            }}
                          />
                        </div>
                      )}

                      {/* Node row */}
                      <div
                        ref={isCurrent ? currentRef : null}
                        className="relative"
                        style={{
                          paddingLeft: isLeft ? "4%" : "0",
                          paddingRight: isLeft ? "0" : "4%",
                          marginLeft: isLeft ? "0" : "auto",
                          maxWidth: "82%",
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

                      {/* Hairline connector to next stage */}
                      {isLast && stageIdx < stageGroups.length - 1 && (
                        <div className="flex justify-center py-2" aria-hidden="true">
                          <div
                            className="w-px h-10"
                            style={{
                              background: getConnectorBackground(
                                lastNodeInStage,
                                firstNodeNextStage
                              ),
                            }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Hairline connector into completion badge */}
        {allNodes.length > 0 && (
          <div className="flex justify-center pt-2" aria-hidden="true">
            <div
              className="w-px h-8"
              style={{
                background: isAllCompleted ? "#10B981" : "#262930",
              }}
            />
          </div>
        )}

        {/* Completion badge at bottom */}
        <div className="flex justify-center pb-6">
          <div
            className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border bg-[#15171A] ${
              isAllCompleted ? "border-[#10B981]/50" : "border-[#262930]"
            }`}
          >
            {isAllCompleted ? (
              <Trophy className="w-4 h-4 text-[#10B981]" strokeWidth={1.75} />
            ) : (
              <Icon.Target className="w-4 h-4 text-[#E05A3A]" />
            )}
            <span
              className={`font-mono-tech text-[11px] uppercase tracking-[0.14em] ${
                isAllCompleted ? "text-[#10B981]" : "text-[#9B9993]"
              }`}
            >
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
            setSelectedNode((prev) =>
              prev ? { ...prev, status: "completed" } : null
            );
          }}
        />
      )}
    </div>
  );
}
