import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

function scoreTone(value) {
  if (value >= 75) return "success";
  if (value >= 50) return "warning";
  return "danger";
}

export default function CandidateCard({ candidate, index }) {
  const tone = scoreTone(candidate.overall_score);
  const topSkills = candidate.skills.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.05 }}
    >
      <Link to={`/candidates/${candidate.id}`}>
        <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-glow">
          <CardContent className="pt-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-semibold text-heading">
                  {candidate.name || "Unnamed candidate"}
                </p>
                <p className="truncate text-xs text-muted">
                  {candidate.email || "No email detected"}
                </p>
              </div>
              <span className="shrink-0 font-display text-2xl font-semibold text-heading">
                {candidate.overall_score}%
              </span>
            </div>

            <Progress value={candidate.overall_score} tone={tone} className="mt-4" />

            <div className="mt-4 flex items-center gap-1.5 text-xs text-muted">
              <Briefcase size={13} />
              {candidate.total_experience_years}{" "}
              {candidate.total_experience_years === 1 ? "year" : "years"} experience
            </div>

            {topSkills.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {topSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {skill}
                  </span>
                ))}
                {candidate.skills.length > topSkills.length && (
                  <span className="rounded-md bg-white/[0.04] px-2 py-1 text-xs text-muted">
                    +{candidate.skills.length - topSkills.length}
                  </span>
                )}
              </div>
            )}

            {candidate.summary && (
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
                {candidate.summary}
              </p>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
