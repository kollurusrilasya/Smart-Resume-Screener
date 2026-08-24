import React from "react";
import { Textarea } from "@/components/ui/textarea";

export default function JobDescriptionInput({ value, onChange }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor="job-description" className="text-sm font-medium text-heading">
          Job description
        </label>
        <span className="text-xs text-muted">{value.length} characters</span>
      </div>
      <Textarea
        id="job-description"
        rows={10}
        placeholder="Paste the full job description — responsibilities, required skills, and years of experience help scoring accuracy."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
