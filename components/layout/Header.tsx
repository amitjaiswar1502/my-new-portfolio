"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { motion, useReducedMotion } from "framer-motion";
import { siteContent } from "@/lib/content";
import { fadeInDown, fadeInReduced } from "@/lib/animations";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const reduced = useReducedMotion();
  const headerMotion = reduced ? fadeInReduced : fadeInDown;
  const { navCta } = siteContent;

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={headerMotion}
      className={`sticky top-0 z-50 w-full transition-[background,box-shadow] duration-300 ${
        isScrolled ? "nav-glass shadow-[0_12px_40px_rgba(0,0,0,0.35)]" : "bg-background"
      }`}
    >
      <nav
        className="container mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10"
        aria-label="Primary"
      >
        <Link
          href="#hero"
          className="shrink-0 font-sans text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {siteContent.siteTitle}
        </Link>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-6 lg:gap-8">
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {siteContent.navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-label-sm uppercase text-zinc-500 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden shrink-0 md:block">
            <Link
              href={navCta.href}
              className={cn(buttonVariants({ variant: "default", size: "sm" }))}
            >
              <span className="relative z-10">{navCta.label}</span>
            </Link>
          </div>

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,380px)] sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left">Navigate</SheetTitle>
              </SheetHeader>
              <nav className="mt-10 flex flex-col gap-6" aria-label="Mobile">
                {siteContent.navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-label-md uppercase text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href={navCta.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "mt-4 w-full justify-center",
                  )}
                >
                  <span className="relative z-10">{navCta.label}</span>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
