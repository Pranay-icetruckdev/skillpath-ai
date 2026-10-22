"use client";

import { motion } from "motion/react";
import { Flame, BookCheck, Clock, Trophy } from "lucide-react";
import { formatTime } from "@/lib/utils";

export default function StatsBar({ user = {} }) {
  const streak = user?.streak ?? 1;
  const topicsCompleted = user?.topicsCompleted ?? 0;
  const learningTimeMinutes = user?.learningTimeMinutes ?? 0;
  const milestonesReached = user?.milestonesReached ?? 0;

  const stats = [
    {
      label: "Current Streak",
      value: `${streak} ${streak === 1 ? "day" : "days"}`,
      icon: Flame,
      color: "var(--node-final)",
    },
    {
      label: "Topics Completed",
      value: topicsCompleted,
      icon: BookCheck,
      color: "var(--node-completed)",
    },
    {
      label: "Learning Time",
      value: formatTime(learningTimeMinutes),
      icon: Clock,
      color: "var(--accent-secondary)",
    },
    {
      label: "Milestones",
      value: milestonesReached,
      icon: Trophy,
      color: "var(--node-milestone)",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
            className="rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-7 h-7 rounded-[var(--radius-sm)] flex items-center justify-center"
                style={{ background: `${stat.color}18` }}
              >
                <Icon
                  className="w-3.5 h-3.5"
                  style={{ color: stat.color }}
                />
              </div>
              <span className="text-xs text-[var(--text-tertiary)]">
                {stat.label}
              </span>
            </div>
            <div className="font-display text-xl font-bold text-[var(--text-primary)]">
              {stat.value}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
