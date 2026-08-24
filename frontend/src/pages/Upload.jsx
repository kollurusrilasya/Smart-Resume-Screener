import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, Loader2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Dropzone from "@/components/upload/Dropzone";
import FilePreviewList from "@/components/upload/FilePreviewList";
import JobDescriptionInput from "@/components/upload/JobDescriptionInput";
import AnalysisResultCard from "@/components/upload/AnalysisResultCard";
import { useResumeFiles } from "@/hooks/useResumeFiles";
import { analyzeResumes } from "@/lib/api";

export default function Upload() {
  const { files, addFiles, removeFile } = useResumeFiles();
  const [jobDescription, setJobDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const canSubmit = files.length > 0 && jobDescription.trim().length > 20;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setIsSubmitting(true);
    setError("");
    setResults(null);
    try {
      const candidates = await analyzeResumes(files, jobDescription);
      setResults(candidates.sort((a, b) => b.overall_score - a.overall_score));
    } catch (err) {
      setError(err.message || "Something went wrong while analyzing resumes.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="text-sm font-medium text-primary">Step 1 of 1</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-heading">
          Upload resumes and the job description
        </h1>
        <p className="mt-2 max-w-xl text-sm text-muted">
          Add one or more resumes and paste the role's job description.
          Screenly will extract structured data and score every candidate
          against it.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Resumes</CardTitle>
            <CardDescription>PDF or plain text, up to 5MB each</CardDescription>
          </CardHeader>
          <CardContent>
            <Dropzone onFiles={addFiles} />
            <FilePreviewList files={files} onRemove={removeFile} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job description</CardTitle>
            <CardDescription>The role you're screening candidates for</CardDescription>
          </CardHeader>
          <CardContent>
            <JobDescriptionInput value={jobDescription} onChange={setJobDescription} />
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 flex items-center justify-between rounded-2xl border border-border bg-card px-6 py-5">
        <p className="text-sm text-muted">
          {files.length === 0
            ? "Add at least one resume to continue."
            : `${files.length} resume${files.length > 1 ? "s" : ""} ready to analyze.`}
        </p>
        <Button size="md" disabled={!canSubmit || isSubmitting} onClick={handleSubmit}>
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Analyzing…
            </>
          ) : (
            <>
              <Sparkles size={16} /> Analyze resumes
            </>
          )}
        </Button>
      </div>

      {error && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {results && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-10 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-semibold text-heading">
              Results
            </h2>
            <Link to="/dashboard" className="text-sm text-primary hover:underline">
              View full dashboard →
            </Link>
          </div>
          {results.map((candidate, i) => (
            <AnalysisResultCard key={candidate.id} candidate={candidate} index={i} />
          ))}
        </motion.div>
      )}
    </section>
  );
}
