"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import { Icon } from "@/components/ui/EditorialIcons";
import Watermark from "@/components/ui/Watermark";
import { useAuth } from "@/lib/supabase/auth-context";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: Icon.Dashboard },
  { label: "My Roadmaps", href: "/dashboard/roadmaps", icon: Icon.Roadmaps },
  { label: "Explore", href: "/dashboard/explore", icon: Icon.Explore },
  { label: "AI Mentor", href: "/dashboard/mentor", icon: Icon.Mentor },
];

const bottomItems = [
  { label: "Settings", href: "/dashboard/settings", icon: Icon.Settings },
  { label: "Profile", href: "/dashboard/profile", icon: Icon.Profile },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user, profile } = useAuth();
  const isMentorRoute = pathname?.startsWith("/dashboard/mentor");

  const displayName =
    profile?.full_name ||
    profile?.username ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Account";

  const secondaryLine = profile?.username
    ? `@${profile.username}`
    : user?.email || "";

  const initial = (displayName[0] || "A").toUpperCase();

  return (
    <aside className="hidden lg:flex flex-col justify-between w-[248px] shrink-0 h-screen sticky top-0 bg-[#121418] border-r border-[#262930]">
      <div>
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center border-b border-[#262930]">
          <Logo href="/dashboard" size={26} />
        </div>

        {/* Primary Nav */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const IconComp = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname?.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-md text-[13.5px] font-medium transition-colors",
                  isActive
                    ? "bg-[#1C1F24] text-[#F2F0EA]"
                    : "text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#15171A]"
                )}
              >
                {isActive && (
                  <span
                    className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E05A3A] rounded-r"
                    aria-hidden="true"
                  />
                )}
                <IconComp
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-[#E05A3A]" : "text-[#6C6A65]"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Pinned Section */}
      <div className="p-3 border-t border-[#262930] space-y-1.5">
        {user && (
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 p-2.5 rounded-md bg-[#15171A] border border-[#262930] hover:border-[#363A44] transition-colors mb-2"
          >
            <div className="w-8 h-8 rounded-full bg-[#E05A3A] text-[#0E0F11] font-bold text-[13px] flex items-center justify-center shrink-0">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-[#F2F0EA] truncate">
                {displayName}
              </p>
              {secondaryLine && (
                <p className="font-mono-tech text-[11px] text-[#6C6A65] truncate">
                  {secondaryLine}
                </p>
              )}
            </div>
          </Link>
        )}

        {bottomItems.map((item) => {
          const IconComp = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 px-3 py-2 rounded-md text-[13.5px] font-medium transition-colors",
                isActive
                  ? "bg-[#1C1F24] text-[#F2F0EA]"
                  : "text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#15171A]"
              )}
            >
              {isActive && (
                <span
                  className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#E05A3A] rounded-r"
                  aria-hidden="true"
                />
              )}
              <IconComp
                className={cn(
                  "w-4 h-4 shrink-0",
                  isActive ? "text-[#E05A3A]" : "text-[#6C6A65]"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {isMentorRoute && (
          <div className="pt-2 px-3 border-t border-[#262930]/60">
            <Watermark variant="inline" />
          </div>
        )}
      </div>
    </aside>
  );
}
