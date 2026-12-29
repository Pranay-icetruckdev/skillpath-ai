"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { BrandLogoSVG } from "./EditorialIcons";

export function LogoIcon({ className, size = 28 }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center flex-shrink-0",
        className
      )}
    >
      <BrandLogoSVG size={size} />
    </span>
  );
}

export default function Logo({
  href = "/dashboard",
  size = 28,
  showText = true,
  className,
  textClassName,
}) {
  const content = (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 group select-none",
        className
      )}
    >
      <BrandLogoSVG size={size} className="shrink-0" />
      {showText && (
        <span
          className={cn(
            "text-[15px] font-semibold tracking-tight text-[#F2F0EA]",
            textClassName
          )}
        >
          SkillPath <span className="text-[#E05A3A]">AI</span>
        </span>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="hover:opacity-90 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}
