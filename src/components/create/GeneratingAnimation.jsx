"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Loader2,
  Compass,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Layers,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

const generationPhases = [
  "Analyzing skill goals & learning parameters...",
  "Integrating profile background & existing skills...",
  "Querying Gemini API for personalized progression...",
  "Synthesizing levels, curated resources & practice challenges...",
  "Finalizing your custom learning journey...",
];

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
      setErrorMessage("");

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
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4 max-w-lg mx-auto">
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="generating"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full space-y-8"
          >
            {/* Animated icon */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/30 flex items-center justify-center"
            >
              <Compass className="w-8 h-8 text-[var(--accent-primary)]" />
            </motion.div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-secondary)] mb-1 block">
                AI Curriculum Engine
              </span>
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                Crafting Your {formData?.skill || "Skill"} Roadmap
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Blending your chosen focus ({formData?.level}) with profile background
              </p>
            </div>

            {/* Step checklist */}
            <div className="space-y-3 text-left max-w-sm mx-auto">
              {generationPhases.map((phase, i) => {
                const isPhaseComplete = i < currentStep;
                const isPhaseCurrent = i === currentStep;

                return (
                  <motion.div
                    key={phase}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                      {isPhaseComplete ? (
                        <div className="w-5 h-5 rounded-full bg-[var(--node-completed)] flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      ) : isPhaseCurrent ? (
                        <Loader2 className="w-5 h-5 text-[var(--accent-primary)] animate-spin" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[var(--border-subtle)]" />
                      )}
                    </div>
                    <span
                      className="text-xs font-medium"
                      style={{
                        color: isPhaseComplete
                          ? "var(--node-completed)"
                          : isPhaseCurrent
                          ? "var(--text-primary)"
                          : "var(--text-tertiary)",
                      }}
                    >
                      {phase}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-[var(--radius-md)] bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2 text-left">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full space-y-6"
          >
            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.15 }}
              className="w-20 h-20 mx-auto rounded-full bg-[var(--node-completed)] flex items-center justify-center shadow-[var(--node-completed-glow)]"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--node-completed)] mb-1 block">
                Progression System Ready
              </span>
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                {formData?.skill} Roadmap Created!
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Structured into progressive stages with lessons, resources, and milestone checkpoints.
              </p>
            </div>

            {/* Generated Stats Pill */}
            {summaryStats.levels > 0 && (
              <div className="flex items-center justify-center gap-6 py-3 px-5 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] w-fit mx-auto text-xs">
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <Layers className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {summaryStats.stages}
                  </span>{" "}
                  Stages
                </div>
                <div className="w-px h-4 bg-[var(--border-subtle)]" />
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span className="font-semibold text-[var(--text-primary)]">
                    {summaryStats.levels}
                  </span>{" "}
                  Progression Levels
                </div>
              </div>
            )}

            <Button size="lg" onClick={handleStartLearning} className="w-full sm:w-auto">
              Start Learning Now
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
