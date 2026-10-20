"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  User,
  Layers,
  Loader2,
} from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

export default function SettingsPage() {
  const { user, profile, signOut } = useAuth();
  const {
    roadmaps,
    deleteRoadmap,
    clearAllRoadmaps,
  } = useRoadmaps();
  const router = useRouter();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isClearingAll, setIsClearingAll] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  const showFeedback = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: "", text: "" }), 4000);
  };

  const handleSignOut = async () => {
    if (confirm("Are you sure you want to log out of SkillPath AI?")) {
      setIsLoggingOut(true);
      try {
        await signOut();
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoggingOut(false);
      }
    }
  };

  const handleDeleteSingle = async (id, title) => {
    if (confirm(`Are you sure you want to delete the roadmap "${title}"? This cannot be undone.`)) {
      setDeletingId(id);
      try {
        await deleteRoadmap(id);
        showFeedback("success", `Deleted roadmap "${title}" successfully.`);
      } catch (err) {
        showFeedback("error", `Failed to delete roadmap: ${err.message}`);
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleClearAll = async () => {
    const confirmation = prompt(
      'WARNING: This will permanently delete ALL your roadmaps and progress.\nType "CLEAR ALL" to confirm:'
    );

    if (confirmation === "CLEAR ALL") {
      setIsClearingAll(true);
      try {
        await clearAllRoadmaps();
        showFeedback("success", "All roadmaps have been permanently cleared.");
      } catch (err) {
        showFeedback("error", `Failed to clear roadmaps: ${err.message}`);
      } finally {
        setIsClearingAll(false);
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
            Account & System Settings
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Manage your account session, data storage, and custom roadmaps
          </p>
        </div>

        {/* Feedback message */}
        {feedback.text && (
          <div
            className={`mb-6 p-4 rounded-[var(--radius-md)] text-sm flex items-center gap-3 ${
              feedback.type === "success"
                ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            ) : (
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <div className="space-y-8">
          {/* 1. Account & Session */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
              <User className="w-4 h-4 text-[var(--accent-primary)]" />
              <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Account & Authentication
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2">
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {profile?.full_name || "Active Session"}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {user?.email || "Connected via Supabase Auth"}
                </p>
                {profile?.username && (
                  <p className="text-xs font-mono text-[var(--accent-primary)] mt-1">
                    @{profile.username}
                  </p>
                )}
              </div>

              <Button
                variant="secondary"
                size="md"
                onClick={handleSignOut}
                disabled={isLoggingOut}
                className="text-red-400 border-red-500/30 hover:bg-red-500/10 hover:border-red-500/50"
              >
                {isLoggingOut ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
                Log Out
              </Button>
            </div>
          </div>

          {/* 2. Roadmaps */}
          <div className="rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[var(--accent-secondary)]" />
                <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  Roadmaps ({roadmaps.length})
                </h2>
              </div>
              <span className="text-xs text-[var(--text-tertiary)]">
                Delete any individual roadmap
              </span>
            </div>

            {roadmaps.length > 0 ? (
              <div className="divide-y divide-[var(--border-subtle)]">
                {roadmaps.map((r) => (
                  <div
                    key={r.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                        {r.title}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] truncate">
                        Level: {r.level} • {r.completedCount || 0}/
                        {r.totalCount || (r.nodes ? r.nodes.length : 0)} topics
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteSingle(r.id, r.title)}
                      disabled={deletingId === r.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-md)] text-xs font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors cursor-pointer flex-shrink-0"
                    >
                      {deletingId === r.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-sm text-[var(--text-secondary)]">
                No roadmaps currently stored.
              </div>
            )}
          </div>

          {/* 3. Danger Zone: Clear All Roadmaps */}
          <div className="rounded-[var(--radius-lg)] bg-red-950/20 border border-red-500/20 p-6">
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-red-500/20 text-red-400">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <h2 className="font-display text-lg font-semibold">
                Danger Zone
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  Clear All Roadmaps
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  Permanently delete all roadmaps, progress, and completed steps across your entire account.
                </p>
              </div>

              <Button
                variant="secondary"
                size="md"
                onClick={handleClearAll}
                disabled={isClearingAll || roadmaps.length === 0}
                className="bg-red-500/10 text-red-400 border-red-500/30 hover:bg-red-500/20 hover:border-red-500/50 flex-shrink-0"
              >
                {isClearingAll ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                Clear All Roadmaps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
