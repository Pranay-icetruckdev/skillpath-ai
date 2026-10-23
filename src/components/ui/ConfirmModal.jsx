"use client";

import { motion, AnimatePresence } from "motion/react";
import { AlertTriangle, Sparkles, X, ShieldAlert, Star } from "lucide-react";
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
  if (!isOpen) return null;

  return (
    <AnimatePresence>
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
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-md rounded-[var(--radius-xl)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] shadow-[var(--shadow-elevated)] overflow-hidden z-10"
        >
          {/* Top subtle amber glow bar */}
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))",
            }}
          />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                <ShieldAlert className="w-5 h-5 text-[var(--accent-primary)]" />
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-2">
              {title}
            </h3>

            {roadmapTitle && (
              <p className="text-sm font-medium text-[var(--accent-primary)] mb-3">
                &ldquo;{roadmapTitle}&rdquo;
              </p>
            )}

            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
              {description}
            </p>

            {/* Stars & Reward Notice Box */}
            <div className="p-3.5 rounded-[var(--radius-md)] bg-[var(--accent-muted)]/60 border border-[var(--accent-primary)]/20 mb-6">
              {starsCount > 0 && (
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400 flex-shrink-0" />
                  <span>Currently has {starsCount} community {starsCount === 1 ? "star" : "stars"}!</span>
                </div>
              )}
              <div className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                <Sparkles className="w-4 h-4 text-[var(--accent-primary)] flex-shrink-0 mt-0.5" />
                <span>{rewardNotice}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
              <button
                type="button"
                onClick={onConfirm}
                disabled={isLoading}
                className="w-full sm:w-auto px-4 py-2.5 rounded-[var(--radius-md)] text-xs font-semibold text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer border border-transparent"
              >
                {confirmText}
              </button>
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
    </AnimatePresence>
  );
}
