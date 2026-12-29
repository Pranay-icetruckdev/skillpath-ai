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
        "rounded-lg bg-[#15171A] border border-[#262930]",
        "transition-colors duration-150",
        hover && "cursor-pointer hover:border-[#363A44]",
        onClick && "cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
