"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/portfolio/SectionShell";
import { SectionEyebrow } from "@/components/portfolio/SectionEyebrow";
import { DisplayHeading } from "@/components/portfolio/DisplayHeading";
import { JourneyItem } from "@/components/portfolio/JourneyItem";
import { siteContent } from "@/lib/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function About() {
  const { item, container } = useScrollReveal();
  const { aboutSection, about, timeline } = siteContent;

  return (
    <SectionShell id="about" tone="lowest">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={item}
          className="max-w-3xl"
        >
          <SectionEyebrow>{aboutSection.eyebrow}</SectionEyebrow>
          <DisplayHeading as="h2" className="mt-4">
            {aboutSection.title}
          </DisplayHeading>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
            {aboutSection.subtitle}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={item}
            className="space-y-6 text-content-wide text-base leading-relaxed text-muted-foreground"
          >
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            className="space-y-10 bg-surface-low p-8 sm:p-10"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            <p className="text-label-sm text-primary">Timeline</p>
            {timeline.map((entry) => (
              <motion.div key={entry.id} variants={item}>
                <JourneyItem entry={entry} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
