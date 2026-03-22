import type { TimelineEntry } from "@/lib/content";
import { cn } from "@/lib/utils";

export function JourneyItem({
  entry,
  className,
}: {
  entry: TimelineEntry;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-2 sm:grid-cols-[minmax(0,140px)_1fr]", className)}>
      <p className="font-mono text-xs uppercase tracking-wider text-primary">
        {entry.range}
      </p>
      <div>
        <p className="font-sans text-base font-semibold text-foreground">
          {entry.title}
        </p>
        <p className="font-mono text-xs text-muted-foreground">{entry.org}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {entry.detail}
        </p>
      </div>
    </div>
  );
}
