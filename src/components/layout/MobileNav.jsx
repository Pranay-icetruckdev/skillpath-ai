"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Map,
  Plus,
  Compass,
  BotMessageSquare,
  User,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Roadmaps", href: "/dashboard/roadmaps", icon: Map },
  { label: "Create", href: "/dashboard/create", icon: Plus, isCreate: true },
  { label: "Explore", href: "/dashboard/explore", icon: Compass },
  { label: "Mentor", href: "/dashboard/mentor", icon: BotMessageSquare },
  { label: "Profile", href: "/dashboard/profile", icon: User },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[var(--bg-secondary)]/95 backdrop-blur-lg border-t border-[var(--border-subtle)]">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));

          if (item.isCreate) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-0.5 -mt-5"
              >
                <div className="w-12 h-12 rounded-full bg-[var(--accent-primary)] flex items-center justify-center">
                  <Icon className="w-6 h-6 text-neutral-950" />
                </div>
                <span className="text-[10px] font-medium text-[var(--accent-primary)]">
                  {item.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5 py-1 px-3 rounded-lg transition-colors",
                isActive
                  ? "text-[var(--accent-primary)]"
                  : "text-[var(--text-tertiary)]"
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
