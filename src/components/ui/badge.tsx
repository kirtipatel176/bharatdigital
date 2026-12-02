import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "neutral",
  children,
}: {
  className?: string;
  variant?: "neutral" | "navy" | "saffron" | "green";
  children: React.ReactNode;
}) {
  const styles = {
    neutral: "bg-[#F7F8FA] text-[#17202A] border-[#E5E7EB]",
    navy: "bg-[#000080]/5 text-[#000080] border-[#000080]/20",
    saffron: "bg-[#FF9933]/10 text-[#9A4B00] border-[#FF9933]/30",
    green: "bg-[#138808]/10 text-[#0D6005] border-[#138808]/25",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-tight",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
