import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function scoreTone(value) {
  if (value >= 75) return "success";
  if (value >= 50) return "warning";
  return "danger";
}

export default function AnalysisResultCard({ candidate, index }) {
  const tone = scoreTone(candidate.overall_score);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <Card className="transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-base font-semibold text-heading">
                {candidate.name || candidate.resume_filename}
              </p>
              <p className="text-xs text-muted">
                {candidate.email || "No email detected"}
              </p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-semibold text-heading">
                {candidate.overall_score}%
              </p>
              <p className="text-xs text-muted">match</p>
            </div>
          </div>

          <Progress value={candidate.overall_score} tone={tone} className="mt-4" />

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { label: "Skills", value: candidate.skills_score },
              { label: "Experience", value: candidate.experience_score },
              { label: "Education", value: candidate.education_score },
            ].map((row) => (
              <div key={row.label}>
                <p className="text-xs text-muted">{row.label}</p>
                <p className="text-sm font-medium text-heading">{row.value}%</p>
              </div>
            ))}
          </div>

          {candidate.summary && (
            <p className="mt-4 text-sm leading-relaxed text-muted">{candidate.summary}</p>
          )}

          {candidate.missing_skills?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {candidate.missing_skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-warning/10 px-2 py-1 text-xs text-warning"
                >
                  {skill}
                </span>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
