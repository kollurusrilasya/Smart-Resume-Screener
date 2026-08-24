import React from "react";
import { motion } from "framer-motion";
import { FileScan, SlidersHorizontal, Sparkles, LayoutDashboard } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: FileScan,
    title: "Structured extraction",
    description:
      "PyMuPDF pulls skills, experience, education, certifications and projects straight out of PDF or plain-text resumes.",
  },
  {
    icon: SlidersHorizontal,
    title: "Weighted match scoring",
    description:
      "Skills, experience and education are scored separately, then combined into one overall match percentage.",
  },
  {
    icon: Sparkles,
    title: "Explainable AI",
    description:
      "Every score ships with a recruiter-friendly justification and a list of missing skills — never a black box.",
  },
  {
    icon: LayoutDashboard,
    title: "Recruiter dashboard",
    description:
      "Search, sort and filter shortlisted candidates the moment resumes finish processing.",
  },
];

export default function FeatureCards() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-12 max-w-lg">
        <p className="text-sm font-medium text-primary">How it works</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-heading">
          From resume pile to ranked shortlist
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
              <CardContent className="pt-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <feature.icon size={19} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
