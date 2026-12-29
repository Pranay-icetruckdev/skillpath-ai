"use client";

import { cn } from "@/lib/utils";

export default function Input({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  className,
  ...props
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label
          htmlFor={id}
          className="font-mono-tech text-[11px] uppercase tracking-wider text-[#9B9993]"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-md",
          "bg-[#15171A] border border-[#262930]",
          "text-[14px] text-[#F2F0EA] placeholder:text-[#6C6A65]",
          "focus:outline-none focus:border-[#E05A3A]",
          "transition-colors duration-150"
        )}
        {...props}
      />
    </div>
  );
}
