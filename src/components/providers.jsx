"use client";

import { AuthProvider } from "@/lib/supabase/auth-context";
import { RoadmapProvider } from "@/lib/supabase/roadmap-context";

export default function Providers({ children }) {
  return (
    <AuthProvider>
      <RoadmapProvider>{children}</RoadmapProvider>
    </AuthProvider>
  );
}
