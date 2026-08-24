import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

/** Signature element: a resume card being scanned line-by-line into a
 *  structured match score — this is the one thing on the page that
 *  should feel authored specifically for a resume-screening product. */
function ScanningResumeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative w-full max-w-sm"
    >
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-card">
        {/* scanning beam */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 overflow-hidden">
          <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent animate-scanline" />
        </div>

        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="text-sm font-medium text-heading">Aditi_Sharma_Resume.pdf</p>
            <p className="text-xs text-muted">Parsed in 1.8s</p>
          </div>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/15 text-success">
            <FileCheck2 size={16} />
          </span>
        </div>

        <div className="space-y-4 px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted">Overall match</span>
            <span className="font-display text-2xl font-semibold text-heading">87%</span>
          </div>
          <Progress value={87} tone="success" />

          <div className="grid grid-cols-3 gap-3 pt-1">
            {[
              { label: "Skills", value: 92, tone: "primary" },
              { label: "Experience", value: 81, tone: "warning" },
              { label: "Education", value: 90, tone: "success" },
            ].map((row, i) => (
              <div key={row.label} className="space-y-2">
                <p className="text-xs text-muted">{row.label}</p>
                <Progress value={row.value} tone={row.tone} className="h-1.5" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* floating badge */}
      <motion.div
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -right-6 -top-5 rounded-xl border border-border bg-card px-3 py-2 shadow-glow"
      >
        <p className="text-xs text-muted">Missing skill</p>
        <p className="text-sm font-medium text-warning">Kubernetes</p>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pb-24 pt-20 lg:grid-cols-2 lg:pt-28">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5 text-xs text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            Built for recruiters who read too many resumes
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="font-display text-balance text-4xl font-semibold leading-tight text-heading sm:text-5xl"
          >
            Screen resumes in seconds,
            <br />
            not spreadsheets.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-5 max-w-md text-balance text-base leading-relaxed text-muted"
          >
            Upload a job description and a stack of resumes. Screenly extracts
            skills and experience, scores every candidate against the role,
            and explains exactly why.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg">
              <Link to="/upload">
                Upload resume <ArrowRight size={16} />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href="#features">See how it works</a>
            </Button>
          </motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ScanningResumeCard />
        </div>
      </div>
    </section>
  );
}
