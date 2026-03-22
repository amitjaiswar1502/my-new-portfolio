"use client";

import { useReducedMotion } from "framer-motion";
import {
  fadeInReduced,
  fadeInUp,
  staggerContainer,
  staggerContainerReduced,
} from "@/lib/animations";

export function useScrollReveal() {
  const reduced = useReducedMotion();

  return {
    item: reduced ? fadeInReduced : fadeInUp,
    container: reduced ? staggerContainerReduced : staggerContainer,
    reduced,
  };
}
