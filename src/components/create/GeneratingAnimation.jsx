"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

const generationPhases = [
  "Analyzing skill goals & learning parameters...",
  "Integrating profile background & existing skills...",
  "Querying Gemini API for personalized progression...",
  "Synthesizing levels, curated resources & practice challenges...",
  "Finalizing your custom learning journey...",
];

function AlertTriangleIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.25V10.5" strokeLinecap="round" />
      <circle cx="10" cy="13.5" r="0.75" fill="currentColor" />
    </svg>
  );
}

export default function GeneratingAnimation({ formData }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [createdRoadmapId, setCreatedRoadmapId] = useState(null);
  const [summaryStats, setSummaryStats] = useState({ levels: 0, stages: 0 });
  const [errorMessage, setErrorMessage] = useState("");

  const hasInitiatedRef = useRef(false);
  const router = useRouter();
  const { profile } = useAuth();
  const { createRoadmap } = useRoadmaps();

  useEffect(() => {
    // Advance generation steps smoothly (re-register interval on StrictMode remount)
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < generationPhases.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1100);

    async function runGeneration() {
      try {
        const payload = {
          formData,
          profile,
        };

        const res = await fetch("/api/generate-roadmap", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: AbortSignal.timeout(55000),
          body: JSON.stringify(payload),
        });

        const data = await res.json();
        const roadmapData = data.roadmap || data.fallbackData;

        if (!res.ok || !roadmapData) {
          throw new Error(data.error || "Failed to generate roadmap curriculum.");
        }

        const savedRoadmap = await createRoadmap(roadmapData);

        setSummaryStats({
          levels: roadmapData.nodes?.length || 0,
          stages: roadmapData.stages?.length || 0,
        });

        if (savedRoadmap?.id) {
          setCreatedRoadmapId(savedRoadmap.id);
        }

        setCurrentStep(generationPhases.length);

        setTimeout(() => {
          setIsComplete(true);
        }, 600);
      } catch (err) {
        console.error("Roadmap generation failed:", err);
        setErrorMessage(err.message || "An error occurred while generating.");
      }
    }

    if (!hasInitiatedRef.current) {
      hasInitiatedRef.current = true;
      runGeneration();
    }

    return () => clearInterval(stepInterval);
  }, [createRoadmap, formData, profile]);

  const handleStartLearning = () => {
    if (createdRoadmapId) {
      router.push(`/roadmap/${createdRoadmapId}`);
    } else {
      router.push("/dashboard/roadmaps");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[65vh] text-center px-6 py-12 max-w-xl mx-auto">
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="generating"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="w-full space-y-8"
          >
            {/* Rotating Compass */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto rounded-full bg-[#15171A] border border-[#E05A3A]/50 flex items-center justify-center text-[#E05A3A]"
            >
              <Icon.Explore className="w-7 h-7" />
            </motion.div>

            <div className="space-y-2">
              <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#E05A3A] block">
                AI Curriculum Engine
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                Crafting Your {formData?.skill || "Skill"} Roadmap
              </h2>
              <p className="text-[13.5px] text-[#9B9993]">
                Blending your chosen focus ({formData?.level || "custom"}) with profile background
              </p>
            </div>

            {/* 5-step checklist card */}
            <div className="rounded-lg bg-[#15171A] border border-[#262930] p-5 space-y-3.5 text-left max-w-md mx-auto">
              {generationPhases.map((phase, i) => {
                const isPhaseComplete = i < currentStep;
                const isPhaseCurrent = i === currentStep;

                return (
                  <motion.div
                    key={phase}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                      {isPhaseComplete ? (
                        <div className="w-5 h-5 rounded-full bg-[#10B981] text-[#0E0F11] flex items-center justify-center">
                          <Icon.Check className="w-3 h-3" />
                        </div>
                      ) : isPhaseCurrent ? (
                        <div
                          className="w-4 h-4 rounded-full border-2 border-[#262930] border-t-[#E05A3A] animate-spin"
                          aria-label="In progress"
                        />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[#262930]" />
                      )}
                    </div>
                    <span
                      className={`text-[12.5px] font-medium leading-snug ${
                        isPhaseComplete
                          ? "text-[#10B981]"
                          : isPhaseCurrent
                          ? "text-[#F2F0EA]"
                          : "text-[#6C6A65]"
                      }`}
                    >
                      {phase}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-md bg-[#D64545]/10 border border-[#D64545]/40 text-[#F2F0EA] text-[13px] flex items-start gap-2.5 text-left max-w-md mx-auto"
              >
                <AlertTriangleIcon className="w-4 h-4 text-[#D64545] shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="w-full space-y-6"
          >
            {/* Success icon (flat, zero glow) */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="w-16 h-16 mx-auto rounded-full bg-[#10B981] text-[#0E0F11] flex items-center justify-center"
            >
              <Icon.Check className="w-8 h-8" />
            </motion.div>

            <div className="space-y-2">
              <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#10B981] block">
                Progression System Ready
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                {formData?.skill || "Custom"} Roadmap Created!
              </h2>
              <p className="text-[14px] text-[#9B9993]">
                Structured into progressive stages with lessons, resources, and milestone checkpoints.
              </p>
            </div>

            {/* Completion stats card */}
            {summaryStats.levels > 0 && (
              <div className="flex items-center justify-center gap-6 py-3.5 px-6 rounded-lg bg-[#15171A] border border-[#262930] w-fit mx-auto text-[13px]">
                <div className="flex items-center gap-2 text-[#9B9993]">
                  <Icon.Layers className="w-4 h-4 text-[#E05A3A]" />
                  <span className="font-mono-tech font-semibold text-[#F2F0EA]">
                    {summaryStats.stages}
                  </span>
                  <span>Stages</span>
                </div>
                <div className="w-px h-4 bg-[#262930]" />
                <div className="flex items-center gap-2 text-[#9B9993]">
                  <Icon.Book className="w-4 h-4 text-[#10B981]" />
                  <span className="font-mono-tech font-semibold text-[#F2F0EA]">
                    {summaryStats.levels}
                  </span>
                  <span>Progression Levels</span>
                </div>
              </div>
            )}

            <div className="pt-1">
              <Button
                size="lg"
                onClick={handleStartLearning}
                className="w-full sm:w-auto"
              >
                Start Learning Now
                <Icon.ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
