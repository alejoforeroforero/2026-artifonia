"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, ExternalLink } from "lucide-react";
import { mapasonoroPage } from "@/lib/content";

export default function MapasonoroPage() {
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
            <MapPin size={28} className="text-accent" />
          </div>

          <h1 className="mt-6 text-4xl leading-tight tracking-tight md:text-5xl">
            {mapasonoroPage.name}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted md:text-xl">
            {mapasonoroPage.tagline}
          </p>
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
            {mapasonoroPage.description}
          </p>
        </motion.div>

        <div className="mt-14">
          <h2 className="text-2xl tracking-tight md:text-3xl">
            Proyectos asociados
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {mapasonoroPage.projects.map((project, i) => (
              <motion.a
                key={project.name}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-8 transition-colors hover:bg-card-hover"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl">{project.name}</h3>
                    <ExternalLink
                      size={18}
                      className="text-muted transition-colors group-hover:text-accent"
                    />
                  </div>
                  <p className="mt-3 leading-relaxed text-muted">
                    {project.description}
                  </p>
                </div>
                <span className="mt-6 text-sm font-medium text-accent">
                  Visitar →
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
