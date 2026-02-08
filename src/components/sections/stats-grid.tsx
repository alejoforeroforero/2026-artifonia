"use client";

import { stats } from "@/lib/content";
import { BentoCard } from "@/components/ui/bento-card";

export function StatsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <BentoCard key={stat.label} colSpan={stat.colSpan} delay={i * 0.08}>
            <span className="font-serif text-4xl text-accent">
              {stat.value}
            </span>
            <h3 className="mt-2 text-lg font-semibold">{stat.label}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {stat.description}
            </p>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
