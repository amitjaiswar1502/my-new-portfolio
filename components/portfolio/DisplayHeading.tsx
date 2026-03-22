import { cn } from "@/lib/utils";

export function DisplayHeading({
  as: Tag = "h2",
  children,
  className,
  size = "lg",
}: {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
  size?: "lg" | "xl";
}) {
  return (
    <Tag
      className={cn(
        size === "xl" ? "text-display-xl" : "text-display-lg",
        "text-foreground",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
