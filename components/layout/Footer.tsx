import Link from "next/link";
import { siteContent } from "@/lib/content";

export function Footer() {
  const { footer } = siteContent;

  return (
    <footer className="bg-surface-lowest">
      <div className="container mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          {footer.notice}
        </p>
        <ul className="flex flex-wrap gap-8">
          {footer.links.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
