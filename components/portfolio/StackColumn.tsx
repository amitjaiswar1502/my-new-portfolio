import type { StackGroup } from "@/lib/content";
import { cn } from "@/lib/utils";

export function StackColumn({
  group,
  className,
}: {
  group: StackGroup;
  className?: string;
}) {
  return (
    <div className={cn("space-y-6", className)}>
      <h3 className="text-label-md text-foreground">{group.title}</h3>
      <ul className="space-y-3 font-mono text-sm text-muted-foreground">
        {group.items.map((item) => (
          <li key={item}>
            <span className="text-primary" aria-hidden>
              /
            </span>{" "}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
