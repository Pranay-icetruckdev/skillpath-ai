"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Video,
  Code,
  FolderOpen,
  Shuffle,
  Sparkles,
  Sprout,
  TreeDeciduous,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StepIndicator from "@/components/create/StepIndicator";
import GeneratingAnimation from "@/components/create/GeneratingAnimation";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// Modern custom Seed Icon matching Lucide stroke and viewBox conventions
function SeedIcon({ className = "w-6 h-6", ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M12 22C16.9706 22 21 17.9706 21 13C21 8.02944 14 2 12 2C10 2 3 8.02944 3 13C3 17.9706 7.02944 22 12 22Z" />
      <path d="M12 7V14C12 16 10.5 17.5 8.5 17.5" />
    </svg>
  );
}

const TOTAL_STEPS = 5;

const suggestions = [
  "Web Development",
  "Photography",
  "Cooking",
  "Machine Learning",
  "Data Science",
  "Graphic Design",
];

const levels = [
  {
    id: "beginner",
    label: "Beginner",
    desc: "I've never done this before",
    icon: SeedIcon,
    stageText: "Seed Stage",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    desc: "I know the fundamentals",
    icon: Sprout,
    stageText: "Plant Stage",
  },
  {
    id: "advanced",
    label: "Advanced",
    desc: "I already have experience",
    icon: TreeDeciduous,
    stageText: "Tree Stage",
  },
];

const timeOptions = [
  { id: "15", label: "15 min/day", desc: "Quick sessions" },
  { id: "30", label: "30 min/day", desc: "Steady pace" },
  { id: "60", label: "1 hour/day", desc: "Dedicated learning" },
  { id: "120", label: "2+ hours/day", desc: "Intensive" },
];

const learningStyles = [
  { id: "video", label: "Video", icon: Video },
  { id: "reading", label: "Reading", icon: BookOpen },
  { id: "hands-on", label: "Hands-on", icon: Code },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "mixed", label: "Mixed", icon: Shuffle },
];

export default function CreateRoadmapPage() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    skill: "",
    level: "",
    time: "",
    goal: "",
    style: "",
  });

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.skill.trim().length > 0;
      case 2:
        return formData.level.length > 0;
      case 3:
        return formData.time.length > 0;
      case 4:
        return formData.goal.trim().length > 0;
      case 5:
        return formData.style.length > 0;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep(step + 1);
    } else {
      setIsGenerating(true);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  if (isGenerating) {
    return (
      <DashboardLayout>
        <GeneratingAnimation formData={formData} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer",
              step === 1
                ? "text-[var(--text-tertiary)] cursor-default"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            )}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />
          <div className="w-16" />
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            {/* Step 1: Skill */}
            {step === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                    What do you want to learn?
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Enter any skill or topic you want to master
                  </p>
                </div>

                <input
                  type="text"
                  value={formData.skill}
                  onChange={(e) =>
                    setFormData({ ...formData, skill: e.target.value })
                  }
                  placeholder="e.g. React Development"
                  className="w-full px-6 py-4 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-lg text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all"
                  autoFocus
                />

                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      onClick={() => setFormData({ ...formData, skill: s })}
                      className="px-4 py-2 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-all cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Level */}
            {step === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                    What&apos;s your current level?
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    This helps us tailor the starting point of your roadmap
                  </p>
                </div>

                <div className="grid gap-3.5">
                  {levels.map((level) => {
                    const Icon = level.icon;
                    const isSelected = formData.level === level.id;
                    return (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, level: level.id })
                        }
                        className={cn(
                          "group flex items-center gap-4 p-4 sm:p-5 rounded-[var(--radius-lg)] border text-left transition-all cursor-pointer relative overflow-hidden",
                          isSelected
                            ? "bg-[var(--accent-muted)] border-[var(--accent-primary)] shadow-[var(--shadow-glow-primary)]"
                            : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-medium)] hover:bg-[var(--bg-elevated)]"
                        )}
                      >
                        <div
                          className={cn(
                            "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200",
                            isSelected
                              ? "bg-[var(--accent-primary)] text-neutral-950 shadow-md scale-105"
                              : "bg-[var(--bg-tertiary)] text-[var(--accent-primary)] border border-[var(--border-subtle)] group-hover:border-[var(--accent-primary)]/40 group-hover:bg-[var(--accent-muted)]/50"
                          )}
                        >
                          <Icon className="w-6 h-6 stroke-[2.2]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-base text-[var(--text-primary)]">
                              {level.label}
                            </span>
                            <span
                              className={cn(
                                "text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full transition-colors",
                                isSelected
                                  ? "bg-neutral-900/60 text-[var(--accent-primary)] border border-[var(--accent-primary)]/40"
                                  : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-subtle)]"
                              )}
                            >
                              {level.stageText}
                            </span>
                          </div>
                          <div className="text-sm text-[var(--text-secondary)] mt-0.5">
                            {level.desc}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Time */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                    How much time can you dedicate?
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    We&apos;ll adjust the pace of your learning journey
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {timeOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() =>
                        setFormData({ ...formData, time: opt.id })
                      }
                      className={cn(
                        "p-5 rounded-[var(--radius-lg)] border text-center transition-all cursor-pointer",
                        formData.time === opt.id
                          ? "bg-[var(--accent-muted)] border-[var(--accent-primary)] shadow-[var(--shadow-glow-primary)]"
                          : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-medium)]"
                      )}
                    >
                      <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                        {opt.label}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] mt-1">
                        {opt.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Goal */}
            {step === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                    What&apos;s your goal?
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Tell us what you want to achieve
                  </p>
                </div>

                <textarea
                  value={formData.goal}
                  onChange={(e) =>
                    setFormData({ ...formData, goal: e.target.value })
                  }
                  placeholder="e.g. Become a professional frontend developer"
                  rows={4}
                  className="w-full px-5 py-4 rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)] transition-all resize-none"
                  autoFocus
                />
              </div>
            )}

            {/* Step 5: Learning Style */}
            {step === 5 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] mb-2">
                    How do you like to learn?
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)]">
                    We&apos;ll prioritize resources that match your style
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {learningStyles.map((style) => {
                    const Icon = style.icon;
                    return (
                      <button
                        key={style.id}
                        onClick={() =>
                          setFormData({ ...formData, style: style.id })
                        }
                        className={cn(
                          "flex flex-col items-center gap-3 p-5 rounded-[var(--radius-lg)] border transition-all cursor-pointer",
                          formData.style === style.id
                            ? "bg-[var(--accent-muted)] border-[var(--accent-primary)] shadow-[var(--shadow-glow-primary)]"
                            : "bg-[var(--bg-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-medium)]"
                        )}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{
                            color:
                              formData.style === style.id
                                ? "var(--accent-primary)"
                                : "var(--text-secondary)",
                          }}
                        />
                        <span
                          className="text-sm font-medium"
                          style={{
                            color:
                              formData.style === style.id
                                ? "var(--text-primary)"
                                : "var(--text-secondary)",
                          }}
                        >
                          {style.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex justify-end mt-10">
          <Button
            size="lg"
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {step === TOTAL_STEPS ? (
              <>
                <Sparkles className="w-4 h-4" />
                Generate My Roadmap
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
