"use client";

import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-[#E05A3A] hover:bg-[#C94B2D] text-[#0E0F11] font-semibold border border-transparent",
  secondary:
    "bg-[#15171A] hover:bg-[#1C1F24] border border-[#262930] hover:border-[#363A44] text-[#F2F0EA] font-medium",
  ghost:
    "bg-transparent border border-transparent text-[#9B9993] hover:text-[#F2F0EA] hover:bg-[#1C1F24] hover:border-[#262930]",
  danger:
    "bg-[#D64545] hover:bg-[#B93838] text-[#F2F0EA] font-semibold border border-transparent",
  success:
    "bg-[#10B981] hover:brightness-110 text-[#0E0F11] font-semibold border border-transparent",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  disabled,
  onClick,
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium rounded-md transition-colors duration-150 cursor-pointer select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E05A3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0F11]",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
