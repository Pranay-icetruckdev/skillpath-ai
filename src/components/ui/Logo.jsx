"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoIcon({ className, size = 32 }) {
  const iconSize = Math.round(size * 0.625);

  return (
    <div
      className={cn(
        "relative rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105",
        className
      )}
      style={{
        width: size,
        height: size,
        background: "linear-gradient(145deg, #262626, #1A1A1A)",
        border: "1px solid rgba(251, 191, 36, 0.35)",
        boxShadow: "0 0 16px rgba(251, 191, 36, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.08)",
      }}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transform transition-transform group-hover:rotate-3"
      >
        <defs>
          <linearGradient id="logoPathGradient" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
        </defs>

        {/* Dynamic progression trajectory */}
        <path
          d="M5 19L9.5 12.5L14 15.5L19 5"
          stroke="url(#logoPathGradient)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Foundation waypoint node */}
        <circle cx="5" cy="19" r="2.2" fill="#F59E0B" />

        {/* Intermediate progress waypoint */}
        <circle cx="9.5" cy="12.5" r="1.6" fill="#FBBF24" />

        {/* Branch / pivot waypoint */}
        <circle cx="14" cy="15.5" r="1.6" fill="#FBBF24" />

        {/* Mastery beacon node with radiating glow */}
        <circle cx="19" cy="5" r="2.6" fill="#FDE68A" />
      </svg>
    </div>
  );
}

export default function Logo({
  href = "/dashboard",
  size = 32,
  showText = true,
  className,
  textClassName,
}) {
  const content = (
    <div className={cn("inline-flex items-center gap-2.5 group select-none", className)}>
      <LogoIcon size={size} />
      {showText && (
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]",
            textClassName
          )}
        >
          SkillPath
          <span className="text-[var(--accent-primary)] font-bold"> AI</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="hover:opacity-95 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}
