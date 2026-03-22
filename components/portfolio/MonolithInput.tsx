import * as React from "react";
import { cn } from "@/lib/utils";

export const monolithFieldClass =
  "w-full bg-surface-lowest px-0 py-3 font-sans text-sm text-foreground placeholder:text-muted-foreground " +
  "border-0 border-b border-transparent shadow-none rounded-none " +
  "focus-visible:border-b-primary focus-visible:outline-none focus-visible:ring-0 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export function MonolithInput({
  className,
  id,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input id={id} className={cn(monolithFieldClass, className)} {...props} />
  );
}

export function MonolithTextarea({
  className,
  id,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      id={id}
      className={cn(monolithFieldClass, "min-h-[140px] resize-y", className)}
      {...props}
    />
  );
}
