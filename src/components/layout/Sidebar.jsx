"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Map,
  Compass,
  BotMessageSquare,
  Settings,
  User,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/lib/supabase/auth-context";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Roadmaps", href: "/dashboard/roadmaps", icon: Map },
  { label: "Explore", href: "/dashboard/explore", icon: Compass },
  { label: "AI Mentor", href: "/dashboard/mentor", icon: BotMessageSquare },
];

const bottomItems = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, profile } = useAuth();

  const displayName =
    profile?.full_name ||
    profile?.username ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Guest Learner";

  const initial = (displayName[0] || "U").toUpperCase();

  return (
    <aside className="hidden lg:flex flex-col w-[260px] h-screen sticky top-0 bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)]">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-2.5 px-6 py-5 border-b border-[var(--border-subtle)] hover:opacity-90 transition-opacity">
        <div className="w-8 h-8 rounded-[var(--radius-md)] bg-[var(--accent-primary)] flex items-center justify-center shadow-[var(--shadow-glow-primary)]">
          <Sparkles className="w-4.5 h-4.5 text-white" />
        </div>
        <span className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
          SkillPath
          <span className="text-[var(--accent-primary)]"> AI</span>
        </span>
      </Link>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-[var(--accent-muted)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
              )}
            >
              <Icon className="w-[18px] h-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User profile preview & bottom nav */}
      <div className="px-3 py-4 border-t border-[var(--border-subtle)] space-y-2">
        {/* User Card */}
        {user && (
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 p-2 rounded-[var(--radius-md)] bg-[var(--bg-tertiary)]/50 hover:bg-[var(--bg-tertiary)] border border-[var(--border-subtle)] transition-colors mb-2 group"
          >
            <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[var(--text-primary)] truncate group-hover:text-[var(--accent-primary)] transition-colors">
                {displayName}
              </p>
              <p className="text-[11px] text-[var(--text-tertiary)] truncate">
                {profile?.username ? `@${profile.username}` : user?.email}
              </p>
            </div>
          </Link>
        )}

        {bottomItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-[var(--radius-md)] text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-[var(--accent-muted)] text-[var(--accent-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"
              )}
            >
              <Icon className="w-[18px] h-[18px]" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
