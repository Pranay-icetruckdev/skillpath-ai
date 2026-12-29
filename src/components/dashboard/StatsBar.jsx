"use client";

import { motion } from "motion/react";
import { Icon } from "@/components/ui/EditorialIcons";
import { formatTime } from "@/lib/utils";

export default function StatsBar({ user = {} }) {
  const streak = user?.streak ?? 0;
  const topicsCompleted = user?.topicsCompleted ?? 0;
  const learningTimeMinutes = user?.learningTimeMinutes ?? 0;
  const milestonesReached = user?.milestonesReached ?? 0;

  const stats = [
    {
      label: "Current Streak",
      value: `${streak} ${streak === 1 ? "Day" : "Days"}`,
      caption: "Active daily momentum",
      icon: Icon.Flame,
      iconClass: "text-[#D4A14A]",
    },
    {
      label: "Topics Completed",
      value: topicsCompleted,
      caption: "Across your roadmaps",
      icon: Icon.CheckCircle,
      iconClass: "text-[#10B981]",
    },
    {
      label: "Learning Time",
      value: formatTime(learningTimeMinutes),
      caption: "Estimated study time",
      icon: Icon.Clock,
      iconClass: "text-[#E05A3A]",
    },
    {
      label: "Milestones",
      value: milestonesReached,
      caption: "Key checkpoints reached",
      icon: Icon.Target,
      iconClass: "text-[#9B9993]",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => {
        const StatIcon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 + i * 0.06, duration: 0.35 }}
            className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg p-5 transition-colors"
          >
            <div className="flex items-center justify-between gap-2 text-[#9B9993] text-[11px] font-mono-tech uppercase tracking-wider">
              <span className="truncate">{stat.label}</span>
              <StatIcon className={`w-4 h-4 shrink-0 ${stat.iconClass}`} />
            </div>
            <div className="mt-3 text-2xl font-bold font-mono-tech text-[#F2F0EA]">
              {stat.value}
            </div>
            <div className="text-[12px] text-[#6C6A65] mt-1">{stat.caption}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
