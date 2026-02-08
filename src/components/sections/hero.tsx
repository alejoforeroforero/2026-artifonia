"use client";

import { motion } from "framer-motion";
import { heroContent } from "@/lib/content";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-3xl"
      >
        <h1 className="text-4xl leading-tight tracking-tight md:text-6xl md:leading-tight">
          {heroContent.title}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted md:text-xl">
          {heroContent.subtitle}
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#proyectos"
            className="rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {heroContent.cta.primary}
          </a>
          <a
            href="#mision"
            className="rounded-full border border-border px-7 py-3 font-medium transition-colors hover:bg-card"
          >
            {heroContent.cta.secondary}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
