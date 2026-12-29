"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Button from "@/components/ui/Button";
import { Icon } from "@/components/ui/EditorialIcons";
import { useAuth } from "@/lib/supabase/auth-context";
import { useRoadmaps } from "@/lib/supabase/roadmap-context";

function Spinner({ className = "w-4 h-4" }) {
  return (
    <svg
      className={`${className} animate-spin`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
      <path d="M21 12a9 9 0 0 0-9-9" strokeLinecap="round" />
    </svg>
  );
}

function WarningIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        d="M10 2.75L18 16.5H2L10 2.75Z"
        strokeLinejoin="round"
      />
      <path d="M10 7.75V11.25" strokeLinecap="round" />
      <circle cx="10" cy="13.75" r="0.65" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function SettingsPage() {
  const { user, profile, signOut } = useAuth();
  const { roadmaps, deleteRoadmap, clearAllRoadmaps } = useRoadmaps();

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
        showFeedback("error", `Failed to log out: ${err.message}`);
      } finally {
        setIsLoggingOut(false);
      }
    }
  };

  const handleDeleteSingle = async (id, title) => {
    if (
      confirm(
        `Are you sure you want to delete the roadmap "${title}"? This cannot be undone.`
      )
    ) {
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-10 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F2F0EA]">
            Account &amp; System Settings
          </h1>
          <p className="text-[13.5px] text-[#9B9993] mt-1">
            Manage your account session, data storage, and custom roadmaps
          </p>
        </div>

        {/* Feedback Alert Banner */}
        {feedback.text && (
          <div
            role="alert"
            className={`p-4 rounded-md text-[13px] flex items-center gap-3 border ${
              feedback.type === "success"
                ? "bg-[#10B981]/10 border-[#10B981]/30 text-[#10B981]"
                : "bg-[#D64545]/10 border-[#D64545]/35 text-[#D64545]"
            }`}
          >
            {feedback.type === "success" ? (
              <Icon.CheckCircle className="w-4 h-4 shrink-0" />
            ) : (
              <WarningIcon className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Card 1: Account & Authentication */}
        <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-5">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
            <Icon.Profile className="w-4 h-4 text-[#E05A3A]" />
            <h2>Account &amp; Authentication</h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#262930]">
            <div className="min-w-0">
              <div className="text-[15px] font-semibold text-[#F2F0EA] truncate">
                {profile?.full_name || "Active Session"}
              </div>
              <div className="text-[13px] text-[#9B9993] truncate">
                {user?.email || "Connected via Supabase Auth"}
              </div>
              {profile?.username && (
                <div className="font-mono-tech text-[11px] text-[#E05A3A] mt-0.5">
                  @{profile.username}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleSignOut}
              disabled={isLoggingOut}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[#D64545]/10 hover:bg-[#D64545]/20 border border-[#D64545]/40 text-[#D64545] text-[13px] font-medium transition-colors cursor-pointer self-start sm:self-auto shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoggingOut ? (
                <Spinner className="w-4 h-4" />
              ) : (
                <Icon.LogOut className="w-4 h-4" />
              )}
              {isLoggingOut ? "Logging Out..." : "Log Out"}
            </button>
          </div>
        </div>

        {/* Card 2: Roadmaps List */}
        <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <div className="flex items-center gap-2 text-[15px] font-semibold text-[#F2F0EA]">
              <Icon.Layers className="w-4 h-4 text-[#E05A3A]" />
              <h2>Roadmaps ({roadmaps.length})</h2>
            </div>
            <span className="text-[12px] text-[#6C6A65]">
              Delete any individual roadmap
            </span>
          </div>

          {roadmaps.length > 0 ? (
            <div className="divide-y divide-[#262930] border-t border-[#262930]">
              {roadmaps.map((r) => {
                const total = r.totalCount || (r.nodes ? r.nodes.length : 0);
                const completed = r.completedCount || 0;
                const levelLabel = (r.level || "custom").toLowerCase();

                return (
                  <div
                    key={r.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-medium text-[#F2F0EA] truncate">
                        {r.title}
                      </div>
                      <div className="font-mono-tech text-[11px] text-[#6C6A65] mt-0.5 truncate">
                        Level: {levelLabel} &bull; {completed}/{total} topics
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteSingle(r.id, r.title)}
                      disabled={deletingId === r.id}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#D64545]/10 hover:bg-[#D64545]/20 border border-[#D64545]/35 text-[#D64545] text-[12px] font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deletingId === r.id ? (
                        <Spinner className="w-3.5 h-3.5" />
                      ) : (
                        <Icon.Trash className="w-3.5 h-3.5" />
                      )}
                      {deletingId === r.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="pt-8 pb-6 border-t border-[#262930] flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-md bg-[#1C1F24] border border-[#262930] flex items-center justify-center text-[#6C6A65] mb-3">
                <Icon.Layers className="w-4 h-4" />
              </div>
              <p className="text-[13.5px] font-medium text-[#F2F0EA]">
                No roadmaps currently stored.
              </p>
              <p className="font-mono-tech text-[11px] text-[#6C6A65] mt-1">
                Generated roadmaps will appear here for management.
              </p>
            </div>
          )}
        </div>

        {/* Card 3: Danger Zone */}
        <div className="bg-[#D64545]/[0.06] border border-[#D64545]/30 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[#D64545]">
            <WarningIcon className="w-4 h-4 shrink-0" />
            <h2>Danger Zone</h2>
          </div>

          <div className="pt-4 border-t border-[#D64545]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[14px] font-medium text-[#F2F0EA]">
                Clear All Roadmaps
              </p>
              <p className="text-[12.5px] text-[#9B9993] mt-0.5">
                Permanently delete all roadmaps, progress, and completed steps
                across your entire account.
              </p>
            </div>

            <Button
              variant="danger"
              size="md"
              onClick={handleClearAll}
              disabled={isClearingAll || roadmaps.length === 0}
              className="shrink-0 self-start sm:self-auto"
            >
              {isClearingAll ? (
                <Spinner className="w-4 h-4" />
              ) : (
                <Icon.Trash className="w-4 h-4" />
              )}
              {isClearingAll ? "Clearing..." : "Clear All Roadmaps"}
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
