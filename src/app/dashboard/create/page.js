"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StepIndicator from "@/components/create/StepIndicator";
import GeneratingAnimation from "@/components/create/GeneratingAnimation";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { cn } from "@/lib/utils";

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
    icon: Icon.Seed,
    stageText: "SEED STAGE",
  },
  {
    id: "intermediate",
    label: "Intermediate",
    desc: "I know the fundamentals",
    icon: Icon.Plant,
    stageText: "PLANT STAGE",
  },
  {
    id: "advanced",
    label: "Advanced",
    desc: "I already have experience",
    icon: Icon.Tree,
    stageText: "TREE STAGE",
  },
];

const timeOptions = [
  { id: "15", label: "15 min/day", desc: "Quick sessions" },
  { id: "30", label: "30 min/day", desc: "Steady pace" },
  { id: "60", label: "1 hour/day", desc: "Dedicated learning" },
  { id: "120", label: "2+ hours/day", desc: "Intensive" },
];

const learningStyles = [
  { id: "video", label: "Video", icon: Icon.Video },
  { id: "reading", label: "Reading", icon: Icon.Book },
  { id: "hands-on", label: "Hands-on", icon: Icon.Code },
  { id: "projects", label: "Projects", icon: Icon.Folder },
  { id: "mixed", label: "Mixed", icon: Icon.Shuffle },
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
      <div className="max-w-3xl mx-auto px-6 py-10 lg:py-14 space-y-12">
        {/* Top Stepper Row */}
        <div className="flex items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={cn(
              "inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors mr-1 sm:mr-2",
              step === 1
                ? "text-[#6C6A65] cursor-default"
                : "text-[#9B9993] hover:text-[#F2F0EA] cursor-pointer"
            )}
          >
            <Icon.ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <StepIndicator currentStep={step} totalSteps={TOTAL_STEPS} />

          <div className="hidden sm:block w-14" aria-hidden="true" />
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {/* Step 1: Skill */}
            {step === 1 && (
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                    What do you want to learn?
                  </h1>
                  <p className="text-[14px] text-[#9B9993]">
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
                  className="w-full px-4 py-3.5 rounded-lg bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] outline-none text-[15px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors"
                  autoFocus
                />

                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormData({ ...formData, skill: s })}
                      className="px-3 py-1.5 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[12px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors cursor-pointer"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Level */}
            {step === 2 && (
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                    What&apos;s your current level?
                  </h1>
                  <p className="text-[14px] text-[#9B9993]">
                    This helps us tailor the starting point of your roadmap
                  </p>
                </div>

                <div className="space-y-3">
                  {levels.map((level) => {
                    const IconComp = level.icon;
                    const isSelected = formData.level === level.id;
                    return (
                      <button
                        key={level.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, level: level.id })
                        }
                        className={cn(
                          "w-full text-left p-4 rounded-lg border transition-colors flex items-center gap-4 cursor-pointer",
                          isSelected
                            ? "bg-[#1C1F24] border-[#E05A3A]"
                            : "bg-[#15171A] border-[#262930] hover:border-[#363A44]"
                        )}
                      >
                        <div
                          className={cn(
                            "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border transition-colors",
                            isSelected
                              ? "bg-[#E05A3A]/12 border-[#E05A3A] text-[#E05A3A]"
                              : "bg-[#121418] border-[#262930] text-[#9B9993]"
                          )}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[15px] font-semibold text-[#F2F0EA]">
                              {level.label}
                            </span>
                            <span
                              className={cn(
                                "font-mono-tech text-[10px] px-2 py-0.5 rounded-sm border",
                                isSelected
                                  ? "bg-[#121418] border-[#E05A3A]/50 text-[#E05A3A]"
                                  : "bg-[#121418] border-[#262930] text-[#9B9993]"
                              )}
                            >
                              {level.stageText}
                            </span>
                          </div>
                          <div className="text-[13px] text-[#9B9993] mt-0.5">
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
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                    How much time can you dedicate?
                  </h1>
                  <p className="text-[14px] text-[#9B9993]">
                    We&apos;ll adjust the pace of your learning journey
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {timeOptions.map((opt) => {
                    const isSelected = formData.time === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, time: opt.id })
                        }
                        className={cn(
                          "p-5 rounded-lg border text-center transition-colors cursor-pointer",
                          isSelected
                            ? "bg-[#1C1F24] border-[#E05A3A]"
                            : "bg-[#15171A] border-[#262930] hover:border-[#363A44]"
                        )}
                      >
                        <div className="text-[15px] font-semibold text-[#F2F0EA]">
                          {opt.label}
                        </div>
                        <div className="font-mono-tech text-[11px] text-[#9B9993] mt-1">
                          {opt.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Goal */}
            {step === 4 && (
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                    What&apos;s your goal?
                  </h1>
                  <p className="text-[14px] text-[#9B9993]">
                    Tell us what you want to achieve
                  </p>
                </div>

                <textarea
                  value={formData.goal}
                  onChange={(e) =>
                    setFormData({ ...formData, goal: e.target.value })
                  }
                  placeholder="e.g. Become a professional frontend developer"
                  rows={5}
                  className="w-full p-4 rounded-lg bg-[#15171A] border border-[#262930] focus:border-[#E05A3A] outline-none text-[14.5px] text-[#F2F0EA] placeholder:text-[#6C6A65] transition-colors resize-none"
                  autoFocus
                />
              </div>
            )}

            {/* Step 5: Learning Style */}
            {step === 5 && (
              <div className="max-w-xl mx-auto space-y-6">
                <div className="text-center space-y-1.5">
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
                    How do you like to learn?
                  </h1>
                  <p className="text-[14px] text-[#9B9993]">
                    We&apos;ll prioritize resources that match your style
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {learningStyles.map((style) => {
                    const IconComp = style.icon;
                    const isSelected = formData.style === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, style: style.id })
                        }
                        className={cn(
                          "p-5 rounded-lg border flex flex-col items-center justify-center gap-2.5 transition-colors cursor-pointer",
                          isSelected
                            ? "bg-[#1C1F24] border-[#E05A3A] text-[#F2F0EA]"
                            : "bg-[#15171A] border-[#262930] hover:border-[#363A44] text-[#9B9993] hover:text-[#F2F0EA]"
                        )}
                      >
                        <IconComp
                          className={cn(
                            "w-5 h-5",
                            isSelected ? "text-[#E05A3A]" : "text-[#9B9993]"
                          )}
                        />
                        <span className="text-[13.5px] font-medium">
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

        {/* Navigation button */}
        <div className="max-w-xl mx-auto flex justify-end pt-2">
          <Button size="lg" onClick={handleNext} disabled={!canProceed()}>
            {step === TOTAL_STEPS ? "Generate My Roadmap" : "Continue"}
            <Icon.ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
