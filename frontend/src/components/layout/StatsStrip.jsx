import React from "react";
import { motion } from "framer-motion";

const stats = [
  { value: "2.1s", label: "avg. resume parse time" },
  { value: "7", label: "structured fields extracted" },
  { value: "0–100%", label: "explainable match score" },
  { value: "3", label: "score dimensions compared" },
];

export default function StatsStrip() {
  return (
    <section className="border-y border-border/60 bg-white/[0.015]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center sm:text-left"
          >
            <p className="font-display text-2xl font-semibold text-heading sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
