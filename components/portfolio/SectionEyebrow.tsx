import { cn } from "@/lib/utils";

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-label-sm text-primary",
        className,
      )}
    >
      {children}
    </p>
  );
}
