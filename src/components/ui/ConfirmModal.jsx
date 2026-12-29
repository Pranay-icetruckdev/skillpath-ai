"use client";

import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, X, ShieldAlert } from "lucide-react";
import { Icon } from "./EditorialIcons";
import Button from "./Button";

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = "Make Roadmap Private?",
  roadmapTitle = "",
  starsCount = 0,
  description = "Are you sure you want to remove this roadmap from the community Explore page?",
  rewardNotice = "In the future, creators with popular shared roadmaps can earn verified creator badges, platform recognition, and exclusive community rewards! By unpublishing, learners won't be able to star or clone your path.",
  confirmText = "Yes, Make Private",
  cancelText = "Keep Sharing on Explore",
  isLoading = false,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Dialog */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-md rounded-lg bg-[#15171A] border border-[#262930] overflow-hidden z-10"
          >
            {/* Top crisp vermilion hairline accent */}
            <div className="h-[2px] w-full bg-[#E05A3A]" />

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-10 h-10 rounded-md bg-[#E05A3A]/10 border border-[#E05A3A]/25 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert className="w-5 h-5 text-[#E05A3A]" />
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="p-1.5 rounded-sm text-[#6C6A65] hover:text-[#F2F0EA] hover:bg-[#1C1F24] border border-transparent hover:border-[#262930] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                id="confirm-modal-title"
                className="text-lg font-semibold tracking-tight text-[#F2F0EA] mb-2"
              >
                {title}
              </h3>

              {roadmapTitle && (
                <p className="font-mono-tech text-[12px] text-[#E05A3A] mb-3">
                  &ldquo;{roadmapTitle}&rdquo;
                </p>
              )}

              <p className="text-[13.5px] text-[#9B9993] leading-relaxed mb-4">
                {description}
              </p>

              {/* Stars & Reward Notice Box */}
              <div className="p-3.5 rounded-md bg-[#121418] border border-[#262930] mb-6">
                {starsCount > 0 && (
                  <div className="flex items-center gap-1.5 font-mono-tech text-[11px] text-[#D4A14A] mb-1.5">
                    <Icon.Star className="w-3.5 h-3.5 flex-shrink-0" filled />
                    <span>
                      {starsCount} community {starsCount === 1 ? "star" : "stars"}
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-2 text-[12px] text-[#9B9993] leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-[#E05A3A] flex-shrink-0 mt-0.5" />
                  <span>{rewardNotice}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
                <Button
                  variant="danger"
                  size="md"
                  onClick={onConfirm}
                  disabled={isLoading}
                  className="w-full sm:w-auto"
                >
                  {confirmText}
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full sm:flex-1"
                  onClick={onClose}
                >
                  {cancelText}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
