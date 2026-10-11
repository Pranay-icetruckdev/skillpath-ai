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
          className="text-sm font-medium text-[var(--text-secondary)]"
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
          "w-full px-4 py-2.5 rounded-[var(--radius-md)]",
          "bg-[var(--bg-tertiary)] border border-[var(--border-subtle)]",
          "text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]",
          "focus:outline-none focus:border-[var(--accent-primary)] focus:ring-1 focus:ring-[var(--accent-primary)]",
          "transition-all duration-200"
        )}
        {...props}
      />
    </div>
  );
}
