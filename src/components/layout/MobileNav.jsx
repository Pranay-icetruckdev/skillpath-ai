"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/EditorialIcons";

const navItems = [
  { label: "Home", href: "/dashboard", icon: Icon.Dashboard },
  { label: "Roadmaps", href: "/dashboard/roadmaps", icon: Icon.Roadmaps },
  { label: "Create", href: "/dashboard/create", icon: Icon.Plus, isCreate: true },
  { label: "Explore", href: "/dashboard/explore", icon: Icon.Explore },
  { label: "Mentor", href: "/dashboard/mentor", icon: Icon.Mentor },
  { label: "Profile", href: "/dashboard/profile", icon: Icon.Profile },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121418]/95 backdrop-blur-lg border-t border-[#262930]">
      <div className="flex items-center justify-around px-2 py-2">
        {navItems.map((item) => {
          const IconComp = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname?.startsWith(item.href));

          if (item.isCreate) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-0.5 -mt-5"
              >
                <div className="w-11 h-11 rounded-full bg-[#E05A3A] hover:bg-[#C94B2D] border border-[#0E0F11] flex items-center justify-center transition-colors">
                  <IconComp className="w-5 h-5 text-[#0E0F11]" />
                </div>
                <span className="font-mono-tech text-[10px] font-medium text-[#E05A3A]">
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
                "flex flex-col items-center gap-0.5 py-1 px-2.5 rounded-md transition-colors",
                isActive
                  ? "text-[#E05A3A]"
                  : "text-[#6C6A65] hover:text-[#9B9993]"
              )}
            >
              <IconComp className="w-[18px] h-[18px]" />
              <span className="font-mono-tech text-[10px] font-medium">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
