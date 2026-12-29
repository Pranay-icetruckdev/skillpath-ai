"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MiniRoadmapPreview from "@/components/landing/MiniRoadmapPreview";
import { BrandLogoSVG, Icon } from "@/components/ui/EditorialIcons";
import { Watermark } from "@/components/ui/Watermark";

const CATALOG_HIGHLIGHTS = [
  {
    rank: "01",
    level: "BEGINNER",
    title: "React Development",
    description:
      "Structured progression from core mental models and hooks to production application architecture.",
    metaLeft: "COMPONENTS & STATE",
    metaRight: "~8 WEEKS",
  },
  {
    rank: "02",
    level: "BEGINNER",
    title: "Acoustic Guitar Foundations",
    description:
      "Progressive practice path covering open chords, rhythm patterns, fingerpicking, and song repertoire.",
    metaLeft: "TECHNIQUE & REPERTOIRE",
    metaRight: "~12 WEEKS",
  },
  {
    rank: "03",
    level: "BEGINNER",
    title: "3D Artist Pathway with Blender",
    description:
      "From viewport navigation and mesh modeling to procedural shading, lighting, and final renders.",
    metaLeft: "MODELING & RENDERING",
    metaRight: "~10 WEEKS",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Define your constraints",
    desc: "Share your target skill, starting level, weekly hours, and preferred learning format in a 5-step intake.",
  },
  {
    step: "02",
    title: "Generate your blueprint",
    desc: "Receive sequenced stages, focused topics, curated resource formats, and practical milestones.",
  },
  {
    step: "03",
    title: "Track & ask in context",
    desc: "Check off topics as you progress while your AI Mentor stays aware of exactly where you are.",
  },
];

export default function LandingPage() {
  const router = useRouter();

  // If redirected to root with ?code= from Supabase Site URL fallback, forward to callback
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (code) {
        router.replace(
          `/auth/callback?code=${encodeURIComponent(code)}&next=/dashboard`
        );
      }
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0E0F11] text-[#F2F0EA]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0E0F11]/95 backdrop-blur-sm border-b border-[#262930]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 hover:opacity-90 transition-opacity shrink-0"
          >
            <BrandLogoSVG size={28} />
            <span className="text-[15px] font-semibold tracking-tight text-[#F2F0EA]">
              SkillPath <span className="text-[#E05A3A]">AI</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[13px] text-[#9B9993]">
            <a href="#architecture" className="hover:text-[#F2F0EA] transition-colors">
              Architecture
            </a>
            <a href="#catalog" className="hover:text-[#F2F0EA] transition-colors">
              Catalog
            </a>
            <a href="#mentor" className="hover:text-[#F2F0EA] transition-colors">
              AI Mentor
            </a>
            <a href="#how-it-works" className="hover:text-[#F2F0EA] transition-colors">
              How It Works
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/login"
              className="px-3.5 py-2 text-[13px] font-medium text-[#9B9993] hover:text-[#F2F0EA] transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[13px] font-semibold transition-colors"
            >
              <span>Start Mapping</span>
              <Icon.ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative border-b border-[#262930] bg-blueprint-grid">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#15171A] border border-[#262930] font-mono-tech text-[11px] tracking-wider text-[#9B9993]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E05A3A]" />
              STRUCTURED LEARNING ARCHITECTURE
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-[-0.03em] leading-[1.06] text-[#F2F0EA]">
              Stop wandering tutorials.
              <br />
              <span className="font-serif-editorial italic font-normal text-[#E05A3A] text-5xl sm:text-6xl lg:text-[68px]">
                Architect your mastery.
              </span>
            </h1>

            <p className="text-[16px] text-[#9B9993] max-w-xl leading-relaxed">
              Generate precision, milestone-driven skill roadmaps calibrated to your weekly hours, current level, and learning style — backed by a mentor synced to every topic you complete.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors"
              >
                <span>Build Your First Path</span>
                <Icon.ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard/explore"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[#F2F0EA] text-[14px] font-medium transition-colors"
              >
                <Icon.Globe className="w-4 h-4 text-[#9B9993]" />
                <span>Explore Community</span>
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#262930] font-mono-tech text-[11px] text-[#6C6A65]">
              <span>5-Step Precision Intake</span>
              <span className="text-[#363A44]">•</span>
              <span>Synced AI Mentor</span>
              <span className="text-[#363A44]">•</span>
              <span>Community Verified</span>
            </div>
          </div>

          {/* Right Column: Interactive Blueprint Preview Card */}
          <div className="lg:col-span-5">
            <MiniRoadmapPreview />
          </div>
        </div>
      </section>

      {/* Typographic Capability Strip */}
      <section className="border-b border-[#262930] bg-[#121418]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#262930]">
          {[
            { num: "5 Steps", label: "Custom Intake Engine" },
            { num: "3 Stages", label: "Seed · Plant · Tree" },
            { num: "100%", label: "Context-Synced Mentor" },
            { num: "0", label: "Passive Fluff" },
          ].map((item) => (
            <div key={item.label} className="p-6 lg:p-8">
              <div className="font-mono-tech text-2xl sm:text-3xl font-medium text-[#F2F0EA]">
                {item.num}
              </div>
              <div className="text-[13px] text-[#9B9993] mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Architectural Feature Grid */}
      <section id="architecture" className="max-w-7xl mx-auto px-6 py-20 scroll-mt-16">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-tech text-[11px] text-[#E05A3A] tracking-wider uppercase mb-2">
            SYSTEM ARCHITECTURE
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F2F0EA]">
            Built like a technical blueprint, not a generic chat wrapper.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              tag: "01 / PERSONALIZATION ENGINE",
              title: "Calibrated to your real constraints",
              desc: "Adapts to your profession, weekly hours, existing skills, and preferred learning style before generating a single milestone.",
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none" aria-hidden="true">
                  <line x1="16" y1="24" x2="224" y2="24" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="72" cy="24" r="5" fill="#E05A3A" />
                  <line x1="16" y1="48" x2="224" y2="48" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="156" cy="48" r="5" fill="#10B981" />
                  <line x1="16" y1="68" x2="224" y2="68" stroke="#262930" strokeWidth="1.5" />
                  <circle cx="110" cy="68" r="5" fill="#F2F0EA" />
                </svg>
              ),
            },
            {
              tag: "02 / COMMUNITY SKILL CATALOG",
              title: "Verified peer-built pathways",
              desc: "Explore and save skill architectures created by real learners across software engineering, music, 3D art, and hands-on crafts.",
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none" aria-hidden="true">
                  <rect x="20" y="16" width="56" height="48" rx="3" stroke="#262930" strokeWidth="1.5" fill="#121418" />
                  <rect x="92" y="16" width="56" height="48" rx="3" stroke="#E05A3A" strokeWidth="1.5" fill="#1C1F24" />
                  <rect x="164" y="16" width="56" height="48" rx="3" stroke="#262930" strokeWidth="1.5" fill="#121418" />
                  <path d="M76 40H92M148 40H164" stroke="#363A44" strokeWidth="1.5" />
                </svg>
              ),
            },
            {
              tag: "03 / CONTEXT-AWARE MENTOR",
              title: "Synced to every completed topic",
              desc: "Directly connected to your active roadmaps and completed topics for targeted drills, doubt resolution, and mastery quizzes.",
              schematic: (
                <svg className="w-full h-24" viewBox="0 0 240 80" fill="none" aria-hidden="true">
                  <circle cx="48" cy="40" r="14" stroke="#10B981" strokeWidth="1.5" />
                  <circle cx="120" cy="40" r="18" stroke="#E05A3A" strokeWidth="1.5" fill="#1C1F24" />
                  <circle cx="192" cy="40" r="14" stroke="#363A44" strokeWidth="1.5" />
                  <path d="M62 40H102M138 40H178" stroke="#363A44" strokeWidth="1.5" strokeDasharray="3 3" />
                </svg>
              ),
            },
          ].map((feat) => (
            <div
              key={feat.tag}
              className="bg-[#15171A] border border-[#262930] rounded-lg p-6 flex flex-col justify-between"
            >
              <div>
                <div className="mb-5 rounded-md bg-[#0E0F11] border border-[#262930] p-2">
                  {feat.schematic}
                </div>
                <div className="font-mono-tech text-[11px] text-[#E05A3A] mb-2">
                  {feat.tag}
                </div>
                <h3 className="text-[17px] font-semibold text-[#F2F0EA] mb-2">
                  {feat.title}
                </h3>
                <p className="text-[13.5px] text-[#9B9993] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Community Paths Strip */}
      <section
        id="catalog"
        className="border-t border-b border-[#262930] bg-[#121418] py-20 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-[11px] text-[#9B9993] tracking-wider uppercase mb-2">
                COMMUNITY SKILL CATALOG
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-[#F2F0EA]">
                Sample architectures ready to explore
              </h2>
            </div>
            <Link
              href="/dashboard/explore"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#E05A3A] hover:text-[#C94B2D] transition-colors"
            >
              <span>Browse full catalog</span>
              <Icon.ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATALOG_HIGHLIGHTS.map((item) => (
              <Link
                key={item.rank}
                href="/dashboard/explore"
                className="bg-[#15171A] border border-[#262930] hover:border-[#363A44] rounded-lg overflow-hidden transition-colors flex flex-col justify-between group"
              >
                <div className="h-[2px] w-full bg-[#E05A3A]" />
                <div className="p-5 space-y-3 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-sm bg-[#1C1F24] border border-[#262930] text-[#9B9993]">
                      PATH {item.rank}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#6C6A65]">
                      {item.level}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-semibold text-[#F2F0EA] group-hover:text-[#E05A3A] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#9B9993] leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="pt-3 border-t border-[#262930] flex items-center justify-between font-mono-tech text-[10.5px] text-[#6C6A65]">
                    <span>{item.metaLeft}</span>
                    <span>{item.metaRight}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Mentor Section */}
      <section id="mentor" className="border-b border-[#262930] py-20 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="font-mono-tech text-[11px] text-[#E05A3A] tracking-wider uppercase">
              CONTEXT-SYNCED MENTOR
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F2F0EA]">
              Guidance grounded in{" "}
              <span className="font-serif-editorial italic font-normal text-[#E05A3A]">
                your exact stage.
              </span>
            </h2>
            <p className="text-[15px] text-[#9B9993] leading-relaxed max-w-xl">
              Skip repeating your background in every prompt. The AI Mentor reads your active roadmaps, completed topics, and learning preferences to answer doubts, quiz understanding, and recommend the next practical drill.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                "Explains concepts against your completed prerequisites",
                "Generates targeted practice exercises on demand",
                "Helps unblock stuck milestones without derailing your path",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-[14px] text-[#F2F0EA]"
                >
                  <span className="mt-0.5 w-4 h-4 rounded-sm bg-[#10B981]/12 border border-[#10B981]/30 text-[#10B981] flex items-center justify-center shrink-0">
                    <Icon.Check className="w-2.5 h-2.5" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#15171A] border border-[#262930] rounded-lg overflow-hidden">
              <div className="px-5 py-3 border-b border-[#262930] bg-[#121418] flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#9B9993]">
                  <Icon.Mentor className="w-3.5 h-3.5 text-[#E05A3A]" />
                  <span>MENTOR // CONTEXT ACTIVE</span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#10B981]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  SYNCED
                </span>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-[#0E0F11] border border-[#262930] rounded-md p-4">
                  <div className="font-mono-tech text-[10px] text-[#6C6A65] uppercase mb-1.5">
                    LEARNER PROMPT
                  </div>
                  <p className="text-[13.5px] text-[#F2F0EA] leading-relaxed">
                    I finished Core Mental Models. What should I focus on first before diving into async state patterns?
                  </p>
                </div>
                <div className="bg-[#1C1F24] border border-[#363A44] rounded-md p-4 space-y-2">
                  <div className="font-mono-tech text-[10px] text-[#E05A3A] uppercase">
                    AI MENTOR
                  </div>
                  <p className="text-[13.5px] text-[#9B9993] leading-relaxed">
                    Since Stage 01 is complete, start with predictable state transitions and cleanup effects. Build one small request-cancellation drill before moving to shared caches.
                  </p>
                  <div className="pt-2 border-t border-[#262930] font-mono-tech text-[10px] text-[#6C6A65]">
                    REFERENCING: STAGE 01 (DONE) → STAGE 02 (ACTIVE)
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works & Final Editorial CTA */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-20 scroll-mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#121418] border border-[#262930] rounded-lg p-6 space-y-3"
            >
              <div className="font-mono-tech text-[11px] text-[#E05A3A] tracking-wider">
                STEP {item.step}
              </div>
              <h3 className="text-[17px] font-semibold text-[#F2F0EA]">
                {item.title}
              </h3>
              <p className="text-[13.5px] text-[#9B9993] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#F2F0EA]">
            Ready to map your next{" "}
            <span className="font-serif-editorial italic font-normal text-[#E05A3A]">
              breakthrough?
            </span>
          </h2>
          <p className="text-[15px] text-[#9B9993] max-w-lg mx-auto">
            Create a custom roadmap in under 60 seconds and start tracking real, structured progress today.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] text-[14px] font-semibold transition-colors"
            >
              <span>Start Mapping Now</span>
              <Icon.ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard/explore"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[#F2F0EA] text-[14px] font-medium transition-colors"
            >
              <span>Browse Catalog</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#262930] bg-[#0E0F11]">
        <div className="max-w-7xl mx-auto py-8 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6C6A65] font-mono-tech">
          <div className="flex items-center gap-2">
            <BrandLogoSVG size={20} />
            <span>SKILLPATH AI // LEARNING ARCHITECTURE ENGINE</span>
          </div>
          <div>© 2026 SKILLPATH AI. ALL RIGHTS RESERVED.</div>
        </div>
        <Watermark variant="footer" />
      </footer>
    </div>
  );
}
