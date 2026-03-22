"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/portfolio/SectionShell";
import { SectionEyebrow } from "@/components/portfolio/SectionEyebrow";
import { DisplayHeading } from "@/components/portfolio/DisplayHeading";
import { StackColumn } from "@/components/portfolio/StackColumn";
import { siteContent } from "@/lib/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Skills() {
  const { item, container } = useScrollReveal();
  const { stackSection } = siteContent;

  return (
    <SectionShell id="skills" tone="canvas">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={item}
          className="max-w-3xl"
        >
          <SectionEyebrow>{stackSection.eyebrow}</SectionEyebrow>
          <DisplayHeading as="h2" className="mt-4">
            {stackSection.title}
          </DisplayHeading>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
            {stackSection.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {siteContent.stackGroups.map((group) => (
            <motion.div key={group.id} variants={item}>
              <StackColumn group={group} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionShell>
  );
}
