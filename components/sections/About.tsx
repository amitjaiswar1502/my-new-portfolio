"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export function About() {
  return (
    <section
      id="about"
      className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="mb-12 text-center"
        >
          <h2 className="mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground text-content-wide mx-auto">
            Get to know more about my background and passion for development
          </p>
        </motion.div>
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative aspect-square w-full max-w-md mx-auto"
          >
            <div className="relative h-full w-full rounded-lg bg-muted">
              {/* Placeholder for avatar image */}
              <div className="flex h-full items-center justify-center text-muted-foreground">
                <span className="text-4xl">👤</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="space-y-6 text-content"
          >
            <p className="text-muted-foreground">
              I'm a dedicated developer with a passion for creating elegant and
              efficient solutions. With expertise in modern web technologies, I
              bring ideas to life through clean code and thoughtful design.
            </p>
            <p className="text-muted-foreground">
              My journey in development has been driven by curiosity and a
              commitment to continuous learning. I enjoy tackling complex
              challenges and turning them into user-friendly experiences.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                React
              </span>
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                Next.js
              </span>
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                TypeScript
              </span>
              <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                Tailwind CSS
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

