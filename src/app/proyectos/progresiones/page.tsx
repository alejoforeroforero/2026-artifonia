"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Music, ExternalLink } from "lucide-react";
import { progresionesPage } from "@/lib/content";

export default function ProgresionesPage() {
  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-6 py-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Volver a Artifonia
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10">
            <Music size={28} className="text-accent" />
          </div>

          <h1 className="mt-6 text-4xl leading-tight tracking-tight md:text-5xl">
            {progresionesPage.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">
            {progresionesPage.tagline}
          </p>

          <a
            href={progresionesPage.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Ir a Progresiones
            <ExternalLink size={16} />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 max-w-3xl"
        >
          <h2 className="text-2xl tracking-tight md:text-3xl">
            Sobre el proyecto
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            {progresionesPage.description}
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {progresionesPage.features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </main>
    </>
  );
}
