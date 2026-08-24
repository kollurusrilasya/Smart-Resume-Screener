import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Mail,
  Phone,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import ScoreRadarChart from "@/components/candidate/ScoreRadarChart";
import ExperienceTimeline from "@/components/candidate/ExperienceTimeline";
import CandidateDetailSkeleton from "@/components/candidate/CandidateDetailSkeleton";
import { getCandidate } from "@/lib/api";

function scoreTone(value) {
  if (value >= 75) return "success";
  if (value >= 50) return "warning";
  return "danger";
}

export default function CandidateDetail() {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getCandidate(id)
      .then((data) => !cancelled && setCandidate(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setIsLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <Link
        to="/dashboard"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-heading"
      >
        <ArrowLeft size={15} /> Back to dashboard
      </Link>

      {isLoading && <CandidateDetailSkeleton />}

      {error && !isLoading && (
        <div className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {candidate && !isLoading && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold text-heading">
                {candidate.name || "Unnamed candidate"}
              </h1>
              <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                {candidate.email && (
                  <span className="flex items-center gap-1.5">
                    <Mail size={14} /> {candidate.email}
                  </span>
                )}
                {candidate.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone size={14} /> {candidate.phone}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Briefcase size={14} /> {candidate.total_experience_years} years experience
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="font-display text-4xl font-semibold text-heading">
                {candidate.overall_score}%
              </p>
              <p className="text-xs text-muted">overall match</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left column: summary, skills, experience, education */}
            <div className="space-y-6 lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Resume summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-muted">
                    {candidate.summary || "No summary available."}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Experience</CardTitle>
                </CardHeader>
                <CardContent>
                  <ExperienceTimeline experience={candidate.experience} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap size={17} className="text-primary" /> Education
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {candidate.education.length === 0 && (
                    <p className="text-sm text-muted">No education entries extracted.</p>
                  )}
                  {candidate.education.map((edu, i) => (
                    <div key={i} className="flex items-baseline justify-between gap-3">
                      <p className="text-sm text-heading">
                        {edu.degree}
                        {edu.institution && <span className="text-muted"> · {edu.institution}</span>}
                      </p>
                      {edu.year && <span className="text-xs text-muted">{edu.year}</span>}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {candidate.projects?.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FolderGit2 size={17} className="text-primary" /> Projects
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {candidate.projects.map((project, i) => (
                      <div key={i}>
                        <p className="text-sm font-medium text-heading">{project.name}</p>
                        {project.description && (
                          <p className="mt-1 text-sm text-muted">{project.description}</p>
                        )}
                        {project.technologies?.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-white/[0.04] px-2 py-0.5 text-xs text-muted"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right column: score breakdown + AI recommendations */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Score breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScoreRadarChart
                    skillsScore={candidate.skills_score}
                    experienceScore={candidate.experience_score}
                    educationScore={candidate.education_score}
                  />
                  <div className="mt-2 space-y-3">
                    {[
                      { label: "Skills", value: candidate.skills_score },
                      { label: "Experience", value: candidate.experience_score },
                      { label: "Education", value: candidate.education_score },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="mb-1 flex justify-between text-xs text-muted">
                          <span>{row.label}</span>
                          <span>{row.value}%</span>
                        </div>
                        <Progress value={row.value} tone={scoreTone(row.value)} />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {candidate.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  {candidate.certifications?.length > 0 && (
                    <>
                      <p className="mb-2 mt-4 flex items-center gap-1.5 text-xs font-medium text-heading">
                        <Award size={13} className="text-primary" /> Certifications
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {candidate.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="rounded-md bg-white/[0.04] px-2 py-1 text-xs text-muted"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {candidate.missing_skills?.length > 0 && (
                    <div>
                      <p className="mb-2 text-xs font-medium text-warning">Missing skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {candidate.missing_skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-warning/10 px-2 py-1 text-xs text-warning"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <p className="text-sm leading-relaxed text-muted">
                    {candidate.justification || "No detailed justification available."}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
}
