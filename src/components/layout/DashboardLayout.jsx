"use client";

import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[var(--bg-primary)]">
      <Sidebar />
      <main className="flex-1 min-h-screen pb-20 lg:pb-0">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
