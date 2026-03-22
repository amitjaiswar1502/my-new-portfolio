"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SectionShell } from "@/components/portfolio/SectionShell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  fadeInReduced,
  fadeInUp,
  staggerContainer,
  staggerContainerReduced,
} from "@/lib/animations";
import { siteContent } from "@/lib/content";

export function Hero() {
  const reduced = useReducedMotion();
  const container = reduced ? staggerContainerReduced : staggerContainer;
  const item = reduced ? fadeInReduced : fadeInUp;
  const { hero } = siteContent;

  return (
    <SectionShell id="hero" tone="canvas" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-[420px] w-[420px] hero-glow"
        aria-hidden
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="container relative mx-auto max-w-7xl"
      >
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <motion.p
              variants={item}
              className="text-label-sm text-primary"
            >
              {hero.eyebrow}
            </motion.p>
            <motion.div variants={item} className="mt-6 space-y-2">
              <h1 className="text-display-xl text-foreground">
                {hero.line1}
                <br />
                {hero.line2}
              </h1>
            </motion.div>
            <motion.p
              variants={item}
              className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              {hero.descriptor}
            </motion.p>
            <motion.div
              variants={item}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link
                href={hero.primaryCta.href}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "inline-flex w-full justify-center sm:w-auto",
                )}
              >
                <span className="relative z-10">{hero.primaryCta.label}</span>
              </Link>
              <Link
                href={hero.secondaryCta.href}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "inline-flex w-full justify-center sm:w-auto",
                )}
              >
                {hero.secondaryCta.label}
              </Link>
            </motion.div>
          </div>
          <motion.div variants={item} className="lg:pb-2">
            <p className="text-content text-sm leading-relaxed text-muted-foreground">
              <span className="mb-3 block font-mono text-xs uppercase tracking-widest text-primary">
                {hero.manifestoLabel}
              </span>
              {hero.manifesto}
            </p>
          </motion.div>
        </div>
        <motion.div variants={item} className="mt-20">
          <a
            href="#projects"
            className="inline-flex items-center gap-3 font-mono text-label-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Scroll
            <ArrowDown className="h-4 w-4 text-primary" aria-hidden />
          </a>
        </motion.div>
      </motion.div>
    </SectionShell>
  );
}
