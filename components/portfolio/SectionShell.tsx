import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "canvas" | "low" | "lowest";

const toneClass: Record<SectionTone, string> = {
  canvas: "bg-background",
  low: "bg-surface-low",
  lowest: "bg-surface-lowest",
};

export function SectionShell({
  id,
  tone = "canvas",
  className,
  children,
}: {
  id?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "px-4 py-20 sm:px-6 sm:py-28 lg:px-10 lg:py-32",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </section>
  );
}
