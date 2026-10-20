"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import AuthCard from "@/components/auth/AuthCard";
import MiniRoadmapPreview from "@/components/landing/MiniRoadmapPreview";
import Logo from "@/components/ui/Logo";

export default function LandingPage() {
  const router = useRouter();

  // If redirected to root with ?code= from Supabase Site URL fallback, forward to callback
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        router.replace(`/auth/callback?code=${encodeURIComponent(code)}&next=/dashboard`);
      }
    }
  }, [router]);
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--bg-primary)]">
      {/* Left — Hero Section */}
      <div className="flex-1 flex flex-col justify-center px-8 py-16 lg:px-16 xl:px-24 relative overflow-hidden">
        {/* Subtle background glow */}
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, var(--accent-muted) 0%, transparent 70%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 max-w-xl"
        >
          {/* Brand Logo */}
          <div className="mb-8">
            <Logo href="/" size={38} textClassName="text-xl" />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-muted)] border border-[var(--accent-primary)]/20 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
            <span className="text-xs font-medium text-[var(--accent-primary)]">
              AI-Powered Learning Paths
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mb-6">
            <span className="text-[var(--text-primary)]">Learn Anything.</span>
            <br />
            <span className="text-gradient">Know What Comes Next.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg lg:text-xl text-[var(--text-secondary)] leading-relaxed mb-10 max-w-md">
            Turn any skill into a personalized learning journey powered by AI.
            From beginner to mastery, one step at a time.
          </p>


        </motion.div>

        {/* Floating Mini Roadmap */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="relative z-10 max-w-xl"
        >
          <div className="rounded-[var(--radius-xl)] bg-[var(--bg-secondary)]/60 border border-[var(--border-subtle)] p-6 backdrop-blur-sm">
            <div className="text-xs font-medium text-[var(--text-tertiary)] uppercase tracking-wider mb-4">
              Sample Learning Path
            </div>
            <MiniRoadmapPreview />
          </div>
        </motion.div>
      </div>

      {/* Right — Auth Section */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 lg:py-0 lg:border-l border-[var(--border-subtle)] bg-[var(--bg-primary)]">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
          className="w-full"
        >
          <AuthCard />
        </motion.div>
      </div>
    </div>
  );
}
