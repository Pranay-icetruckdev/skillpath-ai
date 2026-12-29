"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";
import Watermark from "@/components/ui/Watermark";

export default function DashboardLayout({ children, showWatermark = true }) {
  const pathname = usePathname();
  const isMentorRoute = pathname?.startsWith("/dashboard/mentor");

  return (
    <div className="flex min-h-screen bg-[#0E0F11] text-[#F2F0EA]">
      <Sidebar />
      <main className="flex-1 min-w-0 min-h-screen flex flex-col pb-20 lg:pb-0">
        <div className="flex-1 min-w-0">{children}</div>
        {showWatermark && !isMentorRoute && <Watermark variant="footer" />}
      </main>
      <MobileNav />
    </div>
  );
}
