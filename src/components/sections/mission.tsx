"use client";

import { motion } from "framer-motion";
import { missionContent } from "@/lib/content";

export function Mission() {
  return (
    <section id="mision" className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-10 text-center md:p-14"
      >
        <h2 className="text-3xl tracking-tight md:text-4xl">
          {missionContent.title}
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted">
          {missionContent.text}
        </p>
      </motion.div>
    </section>
  );
}
