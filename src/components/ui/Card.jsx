"use client";

import { cn } from "@/lib/utils";

export default function Card({
  children,
  className,
  hover = false,
  onClick,
  ...props
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-[var(--radius-lg)] bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",
        "transition-all duration-200",
        hover &&
          "cursor-pointer hover:border-[var(--border-medium)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5",
        onClick && "cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
