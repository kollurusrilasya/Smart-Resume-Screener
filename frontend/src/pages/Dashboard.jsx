import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CandidateCard from "@/components/dashboard/CandidateCard";
import CandidateCardSkeleton from "@/components/dashboard/CandidateCardSkeleton";
import DashboardToolbar from "@/components/dashboard/DashboardToolbar";
import { listCandidates } from "@/lib/api";

function matchesExperienceFilter(years, filter) {
  if (filter === "all") return true;
  if (filter === "0-2") return years >= 0 && years < 2;
  if (filter === "2-5") return years >= 2 && years < 5;
  if (filter === "5+") return years >= 5;
  return true;
}

export default function Dashboard() {
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("score_desc");
  const [experienceFilter, setExperienceFilter] = useState("all");

  useEffect(() => {
    let cancelled = false;
    listCandidates()
      .then((data) => !cancelled && setCandidates(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setIsLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleCandidates = useMemo(() => {
    const query = search.trim().toLowerCase();

    const filtered = candidates.filter((c) => {
      const matchesQuery =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        c.skills.some((skill) => skill.toLowerCase().includes(query));
      return matchesQuery && matchesExperienceFilter(c.total_experience_years, experienceFilter);
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (sort) {
        case "score_asc":
          return a.overall_score - b.overall_score;
        case "experience_desc":
          return b.total_experience_years - a.total_experience_years;
        case "name_asc":
          return a.name.localeCompare(b.name);
        case "score_desc":
        default:
          return b.overall_score - a.overall_score;
      }
    });

    return sorted;
  }, [candidates, search, sort, experienceFilter]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 flex flex-wrap items-end justify-between gap-4"
      >
        <div>
          <p className="text-sm font-medium text-primary">Dashboard</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-heading">
            Screened candidates
          </h1>
          <p className="mt-2 text-sm text-muted">
            {isLoading
              ? "Loading…"
              : `${candidates.length} candidate${candidates.length === 1 ? "" : "s"} screened so far.`}
          </p>
        </div>
        <Button asChild variant="secondary">
          <Link to="/upload">Screen more resumes</Link>
        </Button>
      </motion.div>

      <div className="mb-8">
        <DashboardToolbar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          experienceFilter={experienceFilter}
          onExperienceFilterChange={setExperienceFilter}
        />
      </div>

      {error && (
        <div className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          {error}
        </div>
      )}

      {isLoading && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <CandidateCardSkeleton key={i} />
          ))}
        </div>
      )}

      {!isLoading && !error && visibleCandidates.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Users size={20} />
          </span>
          <p className="text-sm font-medium text-heading">
            {candidates.length === 0 ? "No candidates screened yet" : "No candidates match your filters"}
          </p>
          <p className="max-w-sm text-sm text-muted">
            {candidates.length === 0
              ? "Upload resumes and a job description to see ranked candidates here."
              : "Try widening your search or clearing the experience filter."}
          </p>
          {candidates.length === 0 && (
            <Button asChild size="sm" className="mt-2">
              <Link to="/upload">Upload resumes</Link>
            </Button>
          )}
        </div>
      )}

      {!isLoading && !error && visibleCandidates.length > 0 && (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCandidates.map((candidate, i) => (
            <CandidateCard key={candidate.id} candidate={candidate} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
