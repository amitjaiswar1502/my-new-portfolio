"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-screen items-center justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="container mx-auto max-w-4xl text-center"
      >
        <motion.h1
          variants={fadeInUp}
          className="mb-6 text-content-wide"
        >
          Welcome to My Portfolio
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          className="mb-12 text-lg text-muted-foreground text-content-wide mx-auto"
        >
          I'm a passionate developer creating beautiful and functional web
          experiences. Explore my work and let's build something amazing
          together.
        </motion.p>
        <motion.div
          variants={fadeInUp}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button size="lg" className="w-full sm:w-auto">
            View Projects
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto">
            Get in Touch
          </Button>
        </motion.div>
        <motion.div
          variants={fadeInUp}
          className="mt-16 flex justify-center"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="h-5 w-5" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

