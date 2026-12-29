"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/EditorialIcons";

const INITIAL_PREVIEW_NODES = [
  { id: "01", title: "Core Mental Models", meta: "4 Topics • 2.5h", status: "done" },
  { id: "02", title: "State & Async Patterns", meta: "6 Topics • 4.0h", status: "active" },
  { id: "03", title: "Production Deployment", meta: "5 Topics • 3.5h", status: "locked" },
];

export default function MiniRoadmapPreview() {
  const [previewNodes, setPreviewNodes] = useState(INITIAL_PREVIEW_NODES);

  const togglePreviewNode = (id) => {
    setPreviewNodes((prev) =>
      prev.map((node) => {
        if (node.id !== id) return node;
        const nextStatus = node.status === "done" ? "active" : "done";
        return { ...node, status: nextStatus };
      })
    );
  };

  const completedCount = previewNodes.filter((n) => n.status === "done").length;
  const progressPct = Math.round((completedCount / previewNodes.length) * 100);
  const isAllComplete = progressPct === 100;

  return (
    <div className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
      <div className="h-[2px] w-full bg-[#E05A3A]" />
      <div className="p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono-tech text-[10px] tracking-wider text-[#9B9993] uppercase mb-1">
              LIVE BLUEPRINT // INTERACTIVE
            </div>
            <h3 className="text-[18px] font-semibold tracking-tight text-[#F2F0EA]">
              Systems Architecture &amp; React
            </h3>
          </div>
          <span
            className={`px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] font-mono-tech text-[11px] tabular-nums ${
              isAllComplete ? "text-[#10B981]" : "text-[#E05A3A]"
            }`}
          >
            {progressPct}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between font-mono-tech text-[11px] text-[#6C6A65] tabular-nums">
            <span>PROGRESS</span>
            <span>
              {completedCount} / {previewNodes.length} STAGES
            </span>
          </div>
          <div className="h-1.5 w-full bg-[#1C1F24] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                isAllComplete ? "bg-[#10B981]" : "bg-[#E05A3A]"
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Clickable Checklist Nodes with SVG Connector Line */}
        <div className="relative pl-6 space-y-3 pt-1">
          <svg
            className="absolute left-[11px] top-3 bottom-3 w-[2px] h-[calc(100%-24px)]"
            aria-hidden="true"
          >
            <line
              x1="1"
              y1="0"
              x2="1"
              y2="100%"
              stroke="#262930"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          </svg>

          {previewNodes.map((node) => {
            const isDone = node.status === "done";
            const isActive = node.status === "active";

            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={isDone}
                onClick={() => togglePreviewNode(node.id)}
                className={`relative w-full text-left p-3.5 rounded-md border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isDone
                    ? "bg-[#1C1F24] border-[#10B981]/35"
                    : isActive
                    ? "bg-[#1C1F24] border-[#E05A3A]/45"
                    : "bg-[#121418] border-[#262930] hover:border-[#363A44]"
                }`}
              >
                {/* Node Dot on Vertical Axis */}
                <span
                  className={`absolute -left-[20px] w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-colors ${
                    isDone
                      ? "bg-[#10B981] border-[#10B981] text-[#0E0F11]"
                      : isActive
                      ? "bg-[#0E0F11] border-[#E05A3A]"
                      : "bg-[#0E0F11] border-[#363A44]"
                  }`}
                >
                  {isDone && <Icon.Check className="w-2.5 h-2.5" />}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E05A3A]" />
                  )}
                </span>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-tech text-[11px] text-[#6C6A65] shrink-0">
                      {node.id}
                    </span>
                    <span className="text-[13.5px] font-medium text-[#F2F0EA] truncate">
                      {node.title}
                    </span>
                  </div>
                  <div className="font-mono-tech text-[11px] text-[#6C6A65] mt-0.5 pl-6">
                    {node.meta}
                  </div>
                </div>

                <span
                  className={`font-mono-tech text-[10px] px-2 py-0.5 rounded-sm border uppercase shrink-0 ${
                    isDone
                      ? "bg-[#10B981]/12 text-[#10B981] border-[#10B981]/30"
                      : isActive
                      ? "bg-[#E05A3A]/12 text-[#E05A3A] border-[#E05A3A]/35"
                      : "bg-[#15171A] text-[#6C6A65] border-[#262930]"
                  }`}
                >
                  {isDone ? "Done" : isActive ? "Active" : "Locked"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="pt-2 border-t border-[#262930] flex items-center justify-between text-[11px] font-mono-tech text-[#6C6A65]">
          <span>CLICK ANY NODE TO SIMULATE</span>
          <span className="text-[#9B9993]">~10 WEEKS</span>
        </div>
      </div>
    </div>
  );
}
