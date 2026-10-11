"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Check, Loader2, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";

const steps = [
  "Understanding your goal",
  "Mapping prerequisites",
  "Structuring learning stages",
  "Selecting practice topics",
  "Creating your progression",
];

export default function GeneratingAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => setIsComplete(true), 600);
          return prev;
        }
        return prev + 1;
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="generating"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-8"
          >
            {/* Animated icon */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto rounded-full bg-[var(--accent-muted)] flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-[var(--accent-primary)]" />
            </motion.div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mb-2">
                Building your learning path...
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Our AI is crafting your personalized roadmap
              </p>
            </div>

            {/* Step checklist */}
            <div className="space-y-3 text-left max-w-xs mx-auto">
              {steps.map((step, i) => {
                const isStepComplete = i < currentStep;
                const isStepCurrent = i === currentStep;

                return (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 flex-shrink-0 flex items-center justify-center">
                      {isStepComplete ? (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 rounded-full bg-[var(--node-completed)] flex items-center justify-center"
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                      ) : isStepCurrent ? (
                        <Loader2 className="w-5 h-5 text-[var(--accent-primary)] animate-spin" />
                      ) : (
                        <div className="w-2 h-2 rounded-full bg-[var(--border-subtle)]" />
                      )}
                    </div>
                    <span
                      className="text-sm"
                      style={{
                        color: isStepComplete
                          ? "var(--node-completed)"
                          : isStepCurrent
                          ? "var(--text-primary)"
                          : "var(--text-tertiary)",
                      }}
                    >
                      {step}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="w-20 h-20 mx-auto rounded-full bg-[var(--node-completed)] flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-white" />
            </motion.div>

            <div>
              <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                Your path is ready!
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Your personalized learning roadmap has been created
              </p>
            </div>

            <Button
              size="lg"
              onClick={() => router.push("/roadmap/roadmap-react")}
            >
              Start Learning
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
