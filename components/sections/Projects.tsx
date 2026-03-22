"use client";

import { motion } from "framer-motion";
import { SectionShell } from "@/components/portfolio/SectionShell";
import { SectionEyebrow } from "@/components/portfolio/SectionEyebrow";
import { DisplayHeading } from "@/components/portfolio/DisplayHeading";
import { ArtifactCard } from "@/components/portfolio/ArtifactCard";
import { siteContent } from "@/lib/content";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Projects() {
  const { item, container } = useScrollReveal();
  const featured = siteContent.artifacts.find((a) => a.size === "featured");
  const rest = siteContent.artifacts.filter((a) => a.size !== "featured");
  const { projectsSection } = siteContent;

  return (
    <SectionShell id="projects" tone="low">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={item}
          className="max-w-3xl"
        >
          <SectionEyebrow>{projectsSection.eyebrow}</SectionEyebrow>
          <DisplayHeading as="h2" className="mt-4">
            {projectsSection.title}
          </DisplayHeading>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-muted-foreground">
            {projectsSection.subtitle}
          </p>
        </motion.div>

        <motion.div
          className="mt-16 grid gap-6 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {featured ? (
            <motion.div
              variants={item}
              className="lg:col-span-2 lg:row-span-2"
            >
              <ArtifactCard artifact={featured} className="h-full" />
            </motion.div>
          ) : null}
          {rest.map((artifact) => (
            <motion.div key={artifact.id} variants={item}>
              <ArtifactCard artifact={artifact} className="h-full" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionShell>
  );
}
