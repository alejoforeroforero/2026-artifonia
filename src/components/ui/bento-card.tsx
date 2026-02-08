"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  colSpan?: number;
  delay?: number;
}

export function BentoCard({
  children,
  className,
  colSpan = 1,
  delay = 0,
}: BentoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-card-hover",
        colSpan === 2 && "md:col-span-2",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
