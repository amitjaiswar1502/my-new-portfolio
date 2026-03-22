import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import type { SocialLink } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ContactPanel({
  email,
  phone,
  blurb,
  availability,
  socials,
  className,
}: {
  email: string;
  phone?: string;
  blurb: string;
  availability: string;
  socials: readonly SocialLink[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-10", className)}>
      <p className="max-w-prose text-base leading-relaxed text-muted-foreground">
        {blurb}
      </p>
      <div>
        <p className="text-label-sm text-muted-foreground">Email</p>
        <a
          href={`mailto:${email}`}
          className="mt-2 inline-flex items-center gap-2 text-lg font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Mail className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          {email}
        </a>
      </div>
      {phone ? (
        <div>
          <p className="text-label-sm text-muted-foreground">Phone</p>
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="mt-2 inline-flex items-center gap-2 font-mono text-lg font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Phone className="h-5 w-5 shrink-0 text-primary" aria-hidden />
            {phone}
          </a>
        </div>
      ) : null}
      <div>
        <p className="text-label-sm text-muted-foreground">Availability</p>
        <p className="mt-2 font-mono text-sm text-muted-foreground">
          {availability}
        </p>
      </div>
      <div>
        <p className="text-label-sm text-muted-foreground">Channels</p>
        <ul className="mt-4 flex flex-wrap gap-4">
          {socials.map((s) => (
            <li key={s.id}>
              <Link
                href={s.href}
                className="text-label-md text-foreground outline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
