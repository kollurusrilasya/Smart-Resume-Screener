import React from "react";

export default function ExperienceTimeline({ experience }) {
  if (!experience?.length) {
    return <p className="text-sm text-muted">No work experience extracted from this resume.</p>;
  }

  return (
    <ol className="relative space-y-6 border-l border-border pl-6">
      {experience.map((role, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[29px] top-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-medium text-heading">
              {role.title || "Role"}
              {role.company && <span className="text-muted"> · {role.company}</span>}
            </p>
            {role.duration && (
              <span className="text-xs text-muted">{role.duration}</span>
            )}
          </div>
          {role.description && (
            <p className="mt-1 text-sm leading-relaxed text-muted">{role.description}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
