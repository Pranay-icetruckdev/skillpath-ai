import Link from "next/link";
import AuthCard from "@/components/auth/AuthCard";
import { BrandLogoSVG, Icon } from "@/components/ui/EditorialIcons";
import { Watermark } from "@/components/ui/Watermark";

export const metadata = {
  title: "Sign In — SkillPath AI",
  description:
    "Sign in or create your SkillPath AI workspace to build structured, milestone-driven learning roadmaps.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#0E0F11] text-[#F2F0EA]">
      {/* Left Identity Panel */}
      <div className="bg-[#121418] border-b lg:border-b-0 lg:border-r border-[#262930] bg-blueprint-grid p-8 lg:p-12 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[13px] text-[#9B9993] hover:text-[#F2F0EA] transition-colors"
          >
            <Icon.ArrowLeft className="w-4 h-4" />
            <span>Back to SkillPath</span>
          </Link>

          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <BrandLogoSVG size={24} />
            <span className="text-[14px] font-semibold tracking-tight text-[#F2F0EA]">
              SkillPath <span className="text-[#E05A3A]">AI</span>
            </span>
          </Link>
        </div>

        {/* Center Geometric 3-Stage Mastery Blueprint Diagram */}
        <div className="my-12 lg:my-0 space-y-8 max-w-md mx-auto w-full">
          <div className="bg-[#15171A] border border-[#262930] rounded-lg p-6">
            <div className="flex items-center justify-between font-mono-tech text-[10px] tracking-wider text-[#6C6A65] uppercase mb-4">
              <span>PROGRESSION SCHEMATIC</span>
              <span>FIG. 01</span>
            </div>
            <svg
              className="w-full h-36"
              viewBox="0 0 360 124"
              fill="none"
              aria-hidden="true"
            >
              {/* Coordinate baseline ticks */}
              <line x1="20" y1="98" x2="340" y2="98" stroke="#262930" strokeWidth="1" />
              <line x1="60" y1="94" x2="60" y2="102" stroke="#363A44" strokeWidth="1.5" />
              <line x1="180" y1="94" x2="180" y2="102" stroke="#363A44" strokeWidth="1.5" />
              <line x1="300" y1="94" x2="300" y2="102" stroke="#363A44" strokeWidth="1.5" />

              {/* Vertical guide hairlines */}
              <line x1="60" y1="76" x2="60" y2="94" stroke="#262930" strokeWidth="1" strokeDasharray="2 3" />
              <line x1="180" y1="52" x2="180" y2="94" stroke="#262930" strokeWidth="1" strokeDasharray="2 3" />
              <line x1="300" y1="28" x2="300" y2="94" stroke="#262930" strokeWidth="1" strokeDasharray="2 3" />

              {/* Hairline progression curve */}
              <path
                d="M60 76 C 110 76, 130 52, 180 52 C 230 52, 250 28, 300 28"
                stroke="#E05A3A"
                strokeWidth="1.75"
              />

              {/* Stage Nodes */}
              <circle cx="60" cy="76" r="7" fill="#0E0F11" stroke="#10B981" strokeWidth="2" />
              <circle cx="180" cy="52" r="7" fill="#0E0F11" stroke="#E05A3A" strokeWidth="2" />
              <circle cx="300" cy="28" r="8" fill="#E05A3A" />

              {/* Monospace Labels */}
              <text x="60" y="116" textAnchor="middle" fill="#9B9993" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
                01 SEED
              </text>
              <text x="180" y="116" textAnchor="middle" fill="#F2F0EA" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
                02 PLANT
              </text>
              <text x="300" y="116" textAnchor="middle" fill="#E05A3A" fontSize="9" fontFamily="var(--font-jetbrains-mono), monospace">
                03 TREE
              </text>
            </svg>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-[#F2F0EA]">
              Every skill has a structure.{" "}
              <span className="font-serif-editorial italic font-normal text-[#E05A3A]">
                We map yours.
              </span>
            </h2>
            <p className="text-[14.5px] text-[#9B9993] leading-relaxed">
              Calibrated milestones, progress-synced mentoring, and community-tested pathways inside one focused workspace.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#262930]/80">
          <span className="font-mono-tech text-[11px] text-[#6C6A65] tracking-wider">
            SYS.VER 2.4 // LEARNING ARCHITECTURE ENGINE
          </span>
          <Watermark variant="inline" />
        </div>
      </div>

      {/* Right Auth Panel */}
      <div className="p-6 sm:p-8 lg:p-16 flex items-center justify-center bg-[#0E0F11]">
        <AuthCard />
      </div>
    </div>
  );
}
