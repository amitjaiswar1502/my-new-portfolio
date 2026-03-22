import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { ArtifactEntry } from "@/lib/content";

export function ArtifactCard({
  artifact,
  className,
}: {
  artifact: ArtifactEntry;
  className?: string;
}) {
  const isFeatured = artifact.size === "featured";

  return (
    <article
      className={cn(
        "group flex h-full flex-col bg-surface-low p-11 transition-transform duration-300 ease-out",
        "hover:-translate-y-0.5",
        "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background",
        isFeatured && "min-h-[320px] lg:min-h-[420px]",
        className,
      )}
    >
      <div
        className={cn(
          "artifact-texture mb-8 aspect-[16/10] w-full",
          isFeatured ? "min-h-[200px]" : "min-h-[120px]",
        )}
        aria-hidden
      />
      <div className="flex flex-1 flex-col">
        <h3
          className={cn(
            "font-sans font-semibold uppercase tracking-tight text-foreground",
            isFeatured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl",
          )}
        >
          {artifact.title}
        </h3>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground">
          {artifact.description}
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {artifact.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <div className="mt-auto flex gap-3 pt-8">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link href={artifact.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4" />
              View
            </Link>
          </Button>
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link
              href={artifact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
              Code
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
