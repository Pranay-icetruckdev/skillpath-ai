import { cn } from "@/lib/utils";

export function Watermark({ className, variant = "inline" }) {
  const label = (
    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase text-[#6C6A65] select-none">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E05A3A]/70 shrink-0" aria-hidden="true" />
      <span>Made By Pranay</span>
    </span>
  );

  if (variant === "footer") {
    return (
      <div
        className={cn(
          "w-full border-t border-[#262930]/70 px-6 py-3 flex items-center justify-center sm:justify-end",
          className
        )}
      >
        {label}
      </div>
    );
  }

  if (variant === "corner") {
    return (
      <div
        className={cn(
          "flex justify-end px-4 py-2 pointer-events-none select-none",
          className
        )}
      >
        <div className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#15171A]/85 border border-[#262930]/80">
          {label}
        </div>
      </div>
    );
  }

  return <span className={cn("inline-flex items-center", className)}>{label}</span>;
}

export default Watermark;
