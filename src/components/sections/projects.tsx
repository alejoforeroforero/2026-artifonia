"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Music, MapPin } from "lucide-react";
import { projects } from "@/lib/content";

const icons = { Music, MapPin } as const;

export function Projects() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="text-3xl tracking-tight md:text-4xl">Nuestros proyectos</h2>
      <p className="mt-3 max-w-xl text-muted">
        Dos plataformas diseñadas para transformar la educación musical y
        preservar las tradiciones sonoras de la región.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => {
          const Icon = icons[project.icon];
          return (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-8 transition-colors hover:bg-card-hover"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <Icon size={24} className="text-accent" />
                </div>
                <h3 className="mt-5 text-2xl">{project.fullName}</h3>
                <p className="mt-3 leading-relaxed text-muted">
                  {project.description}
                </p>
              </div>
              <Link
                href={project.href}
                className="mt-6 w-fit rounded-full border border-border px-6 py-2.5 text-sm font-medium transition-colors hover:bg-background"
              >
                Explorar {project.name}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
